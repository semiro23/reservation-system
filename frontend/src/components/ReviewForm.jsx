import React, { useState } from "react";
import { createReview } from "../services/reviews";

export default function ReviewForm({ booking, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    ratings: {
      cleanliness: 8,
      comfort: 8,
      location: 8,
      facilities: 8,
      staff: 8,
      valueForMoney: 8
    },
    title: "",
    comment: "",
    travelType: "solo",
    positiveHighlights: "",
    negativeHighlights: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRatingChange = (category, value) => {
    setFormData({
      ...formData,
      ratings: {
        ...formData.ratings,
        [category]: parseFloat(value)
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const reviewData = {
        bookingId: booking._id,
        ratings: formData.ratings,
        title: formData.title,
        comment: formData.comment,
        travelType: formData.travelType,
        positiveHighlights: formData.positiveHighlights
          ? formData.positiveHighlights.split(",").map(s => s.trim()).filter(Boolean)
          : [],
        negativeHighlights: formData.negativeHighlights
          ? formData.negativeHighlights.split(",").map(s => s.trim()).filter(Boolean)
          : []
      };

      await createReview(reviewData);
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  const calculateOverall = () => {
    const { cleanliness, comfort, location, facilities, staff, valueForMoney } = formData.ratings;
    return ((cleanliness + comfort + location + facilities + staff + valueForMoney) / 6).toFixed(1);
  };

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="text-2xl font-bold mb-4">Write a Review</h3>
        <p className="text-gray-600 mb-4">
          How was your stay at <strong>{booking.hotel?.name}</strong>?
        </p>

        {error && (
          <div className="alert alert-error mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Overall Rating Display */}
          <div className="mb-6 p-4 bg-primary text-white rounded text-center">
            <div className="text-4xl font-bold">{calculateOverall()}/10</div>
            <div className="text-sm">Overall Rating</div>
          </div>

          {/* Detailed Ratings */}
          <div className="mb-6">
            <h4 className="font-semibold mb-3">Rate Your Experience (0-10)</h4>
            <div className="space-y-3">
              {Object.entries(formData.ratings).map(([category, value]) => (
                <div key={category}>
                  <label className="flex justify-between items-center mb-1">
                    <span className="capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="font-bold">{value}/10</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={value}
                    onChange={(e) => handleRatingChange(category, e.target.value)}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Review Title */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Review Title *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Summarize your experience"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              minLength={3}
              maxLength={100}
            />
          </div>

          {/* Review Comment */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Your Review *</label>
            <textarea
              className="form-control"
              rows="5"
              placeholder="Share your experience with other travelers..."
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              required
              minLength={10}
              maxLength={1000}
            />
            <small className="text-gray-500">{formData.comment.length}/1000 characters</small>
          </div>

          {/* Travel Type */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Travel Type</label>
            <select
              className="form-control"
              value={formData.travelType}
              onChange={(e) => setFormData({ ...formData, travelType: e.target.value })}
            >
              <option value="solo">Solo</option>
              <option value="couple">Couple</option>
              <option value="family">Family</option>
              <option value="business">Business</option>
              <option value="friends">Friends</option>
            </select>
          </div>

          {/* Positive Highlights */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">What did you like? (Optional)</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Great location, Friendly staff, Clean rooms (comma separated)"
              value={formData.positiveHighlights}
              onChange={(e) => setFormData({ ...formData, positiveHighlights: e.target.value })}
            />
          </div>

          {/* Negative Highlights */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">What could be improved? (Optional)</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Noisy, Small rooms (comma separated)"
              value={formData.negativeHighlights}
              onChange={(e) => setFormData({ ...formData, negativeHighlights: e.target.value })}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="btn btn-primary flex-1"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-outline"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
