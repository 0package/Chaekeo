"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Home, Search, PlusSquare, Leaf } from "lucide-react"

// Mock data for the feed
const posts = [
  {
    id: 1,
    username: "vegan_chef",
    userAvatar: "/vegan-chef-avatar.jpg",
    postImage: "/colorful-vegan-buddha-bowl.jpg",
    likes: 234,
    caption: "오늘의 비건 부다볼 🥗 신선한 채소와 퀴노아로 완성!",
    time: "2시간 전",
  },
  {
    id: 2,
    username: "green_life",
    userAvatar: "/green-lifestyle-avatar.jpg",
    postImage: "/fresh-green-smoothie-bowl.jpg",
    likes: 189,
    caption: "아침을 깨우는 그린 스무디 볼 🌿✨",
    time: "5시간 전",
  },
  {
    id: 3,
    username: "plantbased_daily",
    userAvatar: "/plant-based-avatar.jpg",
    postImage: "/vegan-pasta-with-vegetables.jpg",
    likes: 312,
    caption: "홈메이드 비건 파스타 레시피 공유합니다 🍝💚",
    time: "1일 전",
  },
]

export function MainFeed() {
  const [likedPosts, setLikedPosts] = useState(new Set())

  const toggleLike = (postId) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="mx-auto max-w-screen-md px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold">채커</h1>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Heart className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon">
                <Send className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Stories */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-screen-md px-4 py-4">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {["my_story", "user1", "user2", "user3", "user4", "user5"].map((user, idx) => (
              <div key={user} className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="rounded-full p-0.5 bg-gradient-to-tr from-primary to-accent">
                  <div className="rounded-full p-0.5 bg-background">
                    <Avatar className="h-16 w-16 border-2 border-background">
                      <AvatarImage src={`/abstract-geometric-shapes.png?height=64&width=64&query=user ${idx + 1}`} />
                      <AvatarFallback>{user[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground truncate w-16 text-center">
                  {idx === 0 ? "내 스토리" : user}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      <main className="mx-auto max-w-screen-md">
        <div className="divide-y divide-border">
          {posts.map((post) => (
            <article key={post.id} className="bg-card">
              {/* Post Header */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={post.userAvatar || "/placeholder.svg"} />
                    <AvatarFallback>{post.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{post.username}</p>
                    <p className="text-xs text-muted-foreground">{post.time}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>

              {/* Post Image */}
              <div className="relative aspect-square bg-muted">
                <img
                  src={post.postImage || "/placeholder.svg"}
                  alt={`Post by ${post.username}`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Post Actions */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => toggleLike(post.id)}>
                      <Heart className={`h-6 w-6 ${likedPosts.has(post.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MessageCircle className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Send className="h-6 w-6" />
                    </Button>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Bookmark className="h-6 w-6" />
                  </Button>
                </div>

                {/* Likes Count */}
                <p className="font-semibold text-sm">
                  좋아요 {likedPosts.has(post.id) ? post.likes + 1 : post.likes}개
                </p>

                {/* Caption */}
                <div className="text-sm">
                  <span className="font-semibold mr-2">{post.username}</span>
                  <span>{post.caption}</span>
                </div>

                {/* View Comments */}
                <button className="text-sm text-muted-foreground">댓글 24개 모두 보기</button>

                {/* Add Comment */}
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <input
                    type="text"
                    placeholder="댓글 달기..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button className="text-sm font-semibold text-primary">게시</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-background">
        <div className="mx-auto max-w-screen-md">
          <div className="flex items-center justify-around py-2">
            <Button variant="ghost" size="icon">
              <Home className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <Search className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <PlusSquare className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart className="h-6 w-6" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/my-profile.jpg" />
              <AvatarFallback>나</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </nav>
    </div>
  )
}
