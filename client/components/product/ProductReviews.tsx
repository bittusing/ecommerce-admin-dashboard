import { MessageSquare, Star, Check, X, Clock, User } from "lucide-react";
import { Product, ProductReview } from "@/lib/types";
import { useState } from "react";

interface Props {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
}

export default function ProductReviews({ formData, setFormData }: Props) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  // Sample reviews for demonstration
  const sampleReviews: (ProductReview & { status: 'pending' | 'approved' | 'rejected' })[] = [
    {
      id: "1",
      userName: "Rajesh Kumar",
      email: "rajesh@example.com",
      rating: 5,
      title: "Excellent Product!",
      comment: "This cookware set is amazing! Non-stick coating works perfectly and the quality is top-notch. Highly recommended for daily cooking.",
      date: "2026-02-10",
      helpful: 12,
      status: 'pending'
    },
    {
      id: "2",
      userName: "Priya Sharma",
      email: "priya@example.com",
      rating: 4,
      title: "Good value for money",
      comment: "Nice product overall. The build quality is good and it serves the purpose well. Delivery was quick too.",
      date: "2026-02-09",
      helpful: 8,
      status: 'approved'
    },
    {
      id: "3",
      userName: "Amit Patel",
      email: "amit@example.com",
      rating: 2,
      title: "Not as expected",
      comment: "The product quality is not up to the mark. Had issues with the coating after just 2 weeks of use.",
      date: "2026-02-08",
      helpful: 3,
      status: 'pending'
    },
    {
      id: "4",
      userName: "Sneha Reddy",
      email: "sneha@example.com",
      rating: 5,
      title: "Perfect for my kitchen!",
      comment: "Absolutely love this! Easy to clean, durable, and looks great. Best purchase I've made this year.",
      date: "2026-02-07",
      helpful: 15,
      status: 'approved'
    },
  ];

  const [reviews, setReviews] = useState(sampleReviews);

  const handleApprove = (reviewId: string) => {
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, status: 'approved' as const } : r
    ));
  };

  const handleReject = (reviewId: string) => {
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, status: 'rejected' as const } : r
    ));
  };

  const filteredReviews = reviews.filter(r => 
    filter === 'all' ? true : r.status === filter
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
            <Check className="h-3 w-3" />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">
            <X className="h-3 w-3" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300">
            <Clock className="h-3 w-3" />
            Pending
          </span>
        );
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  const stats = {
    total: reviews.length,
    pending: reviews.filter(r => r.status === 'pending').length,
    approved: reviews.filter(r => r.status === 'approved').length,
    rejected: reviews.filter(r => r.status === 'rejected').length,
    avgRating: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="admin-card p-4 border-l-4 border-l-blue-500">
          <div className="text-sm text-muted-foreground mb-1">Total Reviews</div>
          <div className="text-2xl font-bold text-foreground">{stats.total}</div>
        </div>
        <div className="admin-card p-4 border-l-4 border-l-yellow-500">
          <div className="text-sm text-muted-foreground mb-1">Pending</div>
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
        </div>
        <div className="admin-card p-4 border-l-4 border-l-green-500">
          <div className="text-sm text-muted-foreground mb-1">Approved</div>
          <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
        </div>
        <div className="admin-card p-4 border-l-4 border-l-orange-500">
          <div className="text-sm text-muted-foreground mb-1">Avg Rating</div>
          <div className="text-2xl font-bold text-foreground flex items-center gap-2">
            {stats.avgRating}
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="admin-card p-8 border-l-4 border-l-indigo-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-500/10 rounded-xl">
              <MessageSquare className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Customer Reviews</h2>
              <p className="text-sm text-muted-foreground">Moderate and manage product reviews</p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Pending ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'approved'
                  ? 'bg-green-500 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Approved ({stats.approved})
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No reviews found</p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div
                key={review.id}
                className="border-2 border-border rounded-xl p-6 bg-background hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-foreground">{review.userName}</h3>
                        {getStatusBadge(review.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">{review.email}</p>
                      <div className="flex items-center gap-3 mt-2">
                        {renderStars(review.rating)}
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ml-[68px]">
                  <h4 className="font-medium text-foreground mb-2">{review.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{review.comment}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {review.helpful} people found this helpful
                    </span>

                    {review.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(review.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(review.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                        >
                          <X className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Review Guidelines */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200 mb-3">
          📋 Review Moderation Guidelines
        </h3>
        <ul className="text-xs text-indigo-800 dark:text-indigo-300 space-y-2">
          <li>• <strong>Approve:</strong> Genuine reviews that provide helpful feedback</li>
          <li>• <strong>Reject:</strong> Spam, offensive content, or fake reviews</li>
          <li>• Reviews appear on product page only after approval</li>
          <li>• Customers receive notification when their review is approved</li>
          <li>• Maintain transparency - approve both positive and negative genuine reviews</li>
        </ul>
      </div>
    </div>
  );
}
