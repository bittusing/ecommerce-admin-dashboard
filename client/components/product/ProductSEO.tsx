import { Search, Plus, X } from "lucide-react";
import { Product } from "@/lib/types";
import { useState } from "react";

interface Props {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
}

export default function ProductSEO({ formData, setFormData }: Props) {
  const [newKeyword, setNewKeyword] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      setFormData({
        ...formData,
        seoKeywords: [...(formData.seoKeywords || []), newKeyword.trim()],
      });
      setNewKeyword("");
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setFormData({
      ...formData,
      seoKeywords: formData.seoKeywords?.filter((k) => k !== keyword),
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="admin-card p-8 border-l-4 border-l-orange-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-500/10 rounded-xl">
            <Search className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">SEO Optimization</h2>
            <p className="text-sm text-muted-foreground">Improve search engine visibility</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* SEO Title */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              SEO Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="seoTitle"
              value={formData.seoTitle || ""}
              onChange={handleChange}
              maxLength={60}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors"
              placeholder="SEO optimized title (50-60 characters)"
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-muted-foreground">
                Appears in search results and browser tabs
              </p>
              <p className={`text-xs font-medium ${
                (formData.seoTitle?.length || 0) > 60 ? 'text-red-600' : 
                (formData.seoTitle?.length || 0) > 50 ? 'text-orange-600' : 'text-green-600'
              }`}>
                {formData.seoTitle?.length || 0}/60
              </p>
            </div>
          </div>

          {/* Meta Description */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Meta Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="seoDescription"
              value={formData.seoDescription || ""}
              onChange={handleChange}
              maxLength={160}
              rows={4}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors resize-none"
              placeholder="Compelling description for search results (150-160 characters)"
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-muted-foreground">
                Shown under the title in search results
              </p>
              <p className={`text-xs font-medium ${
                (formData.seoDescription?.length || 0) > 160 ? 'text-red-600' : 
                (formData.seoDescription?.length || 0) > 150 ? 'text-orange-600' : 'text-green-600'
              }`}>
                {formData.seoDescription?.length || 0}/160
              </p>
            </div>
          </div>

          {/* SEO Keywords */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              SEO Keywords
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddKeyword();
                  }
                }}
                className="flex-1 rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors"
                placeholder="Add keyword and press Enter"
              />
              <button
                type="button"
                onClick={handleAddKeyword}
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-medium text-white hover:bg-orange-600 transition-colors"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            
            {formData.seoKeywords && formData.seoKeywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.seoKeywords.map((keyword, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleRemoveKeyword(keyword)}
                    className="inline-flex items-center gap-2 rounded-full bg-orange-100 dark:bg-orange-900/30 px-4 py-2 text-sm font-medium text-orange-700 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors"
                  >
                    {keyword}
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              Add 5-10 relevant keywords to improve search rankings
            </p>
          </div>

          {/* SEO Preview */}
          <div className="border-2 border-border rounded-xl p-6 bg-secondary/10">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              🔍 Search Result Preview
            </h3>
            <div className="space-y-2">
              <div className="text-xl text-blue-600 hover:underline cursor-pointer">
                {formData.seoTitle || "Your SEO Title Here"}
              </div>
              <div className="text-sm text-green-700 dark:text-green-400">
                https://bartanbazar.netlify.app/product/{formData.slug || "product-slug"}
              </div>
              <div className="text-sm text-muted-foreground">
                {formData.seoDescription || "Your meta description will appear here. Make it compelling to increase click-through rates!"}
              </div>
            </div>
          </div>

          {/* SEO Tips */}
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-orange-900 dark:text-orange-200 mb-2">
              💡 SEO Best Practices
            </h3>
            <ul className="text-xs text-orange-800 dark:text-orange-300 space-y-1">
              <li>• Include main keyword in title and description</li>
              <li>• Keep title under 60 characters for full display</li>
              <li>• Write compelling descriptions (150-160 chars)</li>
              <li>• Use natural language, avoid keyword stuffing</li>
              <li>• Make each product's SEO unique</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
