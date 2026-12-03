
"use client";

import { useMemo, useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { createClient } from "@/lib/supabase/client";

type RichTextEditorProps = {
  content: string;
  onChange: (content: string) => void;
};

export default function RichTextEditor({
  content,
  onChange,
}: RichTextEditorProps) {
  const supabase = useMemo(() => createClient(), []);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Image.configure({
        inline: false,
        allowBase64: false,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: [
          "min-h-[350px]",
          "px-5 py-4",
          "text-sm leading-8 text-[#252A30]",
          "outline-none",
          "[&_ul]:!list-disc",
          "[&_ul]:!pl-8",
          "[&_ol]:!list-decimal",
          "[&_ol]:!pl-8",
          "[&_li]:!my-1",
          "[&_li]:!pl-1",
          "[&_h1]:!my-5",
          "[&_h1]:!text-3xl",
          "[&_h1]:!font-bold",
          "[&_h2]:!my-4",
          "[&_h2]:!text-2xl",
          "[&_h2]:!font-bold",
          "[&_h3]:!my-3",
          "[&_h3]:!text-xl",
          "[&_h3]:!font-bold",
          "[&_blockquote]:!my-4",
          "[&_blockquote]:!border-l-4",
          "[&_blockquote]:!border-[#B20E03]",
          "[&_blockquote]:!pl-4",
          "[&_blockquote]:!italic",
          "[&_blockquote]:!text-[#66615B]",
          "[&_p]:!my-2",
          "[&_a]:!text-[#B20E03]",
          "[&_a]:!underline",
          "[&_img]:!my-4",
          "[&_img]:!max-w-full",
          "[&_img]:!rounded-lg",
        ].join(" "),
      },
    },
  });

  async function handleImageUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    const activeEditor = editor;

    if (!activeEditor) {
      setUploadMessage("Editor belum siap. Silakan coba kembali.");
      event.target.value = "";
      return;
    }

    setUploadMessage("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadMessage("Format gambar harus JPG, PNG, atau WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadMessage("Ukuran gambar maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(
          "Sesi login tidak ditemukan. Silakan login kembali."
        );
      }

      const extension =
        file.name.split(".").pop()?.toLowerCase() || "jpg";

      const filePath = `${user.id}/content/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("article-images")
        .upload(filePath, file, {
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        throw new Error(
          "Gagal mengunggah gambar: " + uploadError.message
        );
      }

      const { data: publicUrl } = supabase.storage
        .from("article-images")
        .getPublicUrl(filePath);

      activeEditor
        .chain()
        .focus()
        .setImage({
          src: publicUrl.publicUrl,
          alt: file.name,
        })
        .run();

      setUploadMessage(
        "Gambar berhasil diunggah dan dimasukkan ke artikel."
      );
    } catch (error) {
      setUploadMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengunggah gambar."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function addLink() {
    if (!editor) return;

    const previousUrl =
      editor.getAttributes("link").href || "";

    const url = window.prompt(
      "Masukkan URL tautan:",
      previousUrl
    );

    if (url === null) return;

    if (url.trim() === "") {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();
      return;
    }

    const validUrl = /^(https?:\/\/|mailto:|tel:)/i.test(
      url.trim()
    )
      ? url.trim()
      : `https://${url.trim()}`;

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: validUrl })
      .run();
  }

  const buttonClass = (active: boolean) =>
    `rounded-md border px-3 py-2 text-xs font-semibold transition ${
      active
        ? "border-[#B20E03] bg-[#B20E03] text-white"
        : "border-[#E7E0D7] bg-white text-[#514D48] hover:border-[#B20E03] hover:text-[#B20E03]"
    }`;

  if (!editor) {
    return (
      <div className="min-h-[350px] rounded-md border border-[#E7E0D7] bg-white p-5 text-sm text-[#66615B]">
        Menyiapkan editor...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#E7E0D7] bg-white">
      {/* TOOLBAR */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7E0D7] bg-[#FAF8F5] p-3">
        <select
          aria-label="Format paragraf"
          value={
            editor.isActive("heading", { level: 1 })
              ? "h1"
              : editor.isActive("heading", { level: 2 })
                ? "h2"
                : editor.isActive("heading", { level: 3 })
                  ? "h3"
                  : "paragraph"
          }
          onChange={(event) => {
            const value = event.target.value;

            if (value === "paragraph") {
              editor.chain().focus().setParagraph().run();
            } else {
              const level = Number(value.substring(1)) as
                | 1
                | 2
                | 3;

              editor
                .chain()
                .focus()
                .toggleHeading({ level })
                .run();
            }
          }}
          className={buttonClass(false)}
        >
          <option value="paragraph">Paragraf</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
        </select>

        {/* BOLD */}
        <button
          type="button"
          title="Bold"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={buttonClass(editor.isActive("bold"))}
        >
          <strong>B</strong>
        </button>

        {/* ITALIC */}
        <button
          type="button"
          title="Italic"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={buttonClass(editor.isActive("italic"))}
        >
          <i>I</i>
        </button>

        {/* UNDERLINE */}
        <button
          type="button"
          title="Underline"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={buttonClass(editor.isActive("underline"))}
        >
          <u>U</u>
        </button>

        <button
          type="button"
          title="Strikethrough"
          onClick={() =>
            editor.chain().focus().toggleStrike().run()
          }
          className={buttonClass(editor.isActive("strike"))}
        >
          <s>S</s>
        </button>

        <button
          type="button"
          title="Bullet list"
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
          className={buttonClass(editor.isActive("bulletList"))}
        >
          • Daftar
        </button>

        <button
          type="button"
          title="Ordered list"
          onClick={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
          className={buttonClass(editor.isActive("orderedList"))}
        >
          1. Daftar
        </button>

        <button
          type="button"
          title="Blockquote"
          onClick={() =>
            editor.chain().focus().toggleBlockquote().run()
          }
          className={buttonClass(editor.isActive("blockquote"))}
        >
          Kutipan
        </button>

        <button
          type="button"
          title="Rata kiri"
          onClick={() =>
            editor.chain().focus().setTextAlign("left").run()
          }
          className={buttonClass(editor.isActive({ textAlign: "left" }))}
        >
          Kiri
        </button>

        <button
          type="button"
          title="Rata tengah"
          onClick={() =>
            editor.chain().focus().setTextAlign("center").run()
          }
          className={buttonClass(editor.isActive({ textAlign: "center" }))}
        >
          Tengah
        </button>

        <button
          type="button"
          title="Rata kanan"
          onClick={() =>
            editor.chain().focus().setTextAlign("right").run()
          }
          className={buttonClass(editor.isActive({ textAlign: "right" }))}
        >
          Kanan
        </button>

        <button
          type="button"
          title="Justify"
          onClick={() =>
            editor.chain().focus().setTextAlign("justify").run()
          }
          className={buttonClass(editor.isActive({ textAlign: "justify" }))}
        >
          Justify
        </button>

        <button
          type="button"
          title="Tambah tautan"
          onClick={addLink}
          className={buttonClass(editor.isActive("link"))}
        >
          Tautan
        </button>

        <button
          type="button"
          title="Upload gambar dari komputer"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className={buttonClass(false)}
        >
          {uploading ? "Mengunggah..." : "+ Upload Gambar"}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageUpload}
          className="hidden"
        />

        <button
          type="button"
          title="Garis horizontal"
          onClick={() =>
            editor.chain().focus().setHorizontalRule().run()
          }
          className={buttonClass(false)}
        >
          Garis
        </button>
      </div>

      {/* EDITOR */}
      <EditorContent editor={editor} />

      {/* UPLOAD MESSAGE */}
      {uploadMessage && (
        <div
          className={`border-t px-4 py-3 text-xs ${
            uploadMessage.startsWith("Gambar berhasil")
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {uploadMessage}
        </div>
      )}

      {/* EDITOR FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E0D7] bg-[#FAF8F5] px-4 py-3">
        <span className="text-xs text-[#66615B]">
          Editor artikel Solidarity Law Office
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="rounded-md border border-[#E7E0D7] px-3 py-2 text-xs font-semibold text-[#514D48] disabled:opacity-40"
          >
            Undo
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="rounded-md border border-[#E7E0D7] px-3 py-2 text-xs font-semibold text-[#514D48] disabled:opacity-40"
          >
            Redo
          </button>
        </div>
      </div>
    </div>
  );
}
