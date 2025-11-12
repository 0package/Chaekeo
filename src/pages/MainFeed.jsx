"use client"

import { useState } from "react"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Search, PlusSquare, Home, Compass } from "lucide-react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Card } from "../components/ui/card"

export default function MainFeed() {
  const [posts] = useState([
    {
      id: 1,
      username: "비건셰프",
      avatar: "/vegan-chef-avatar.jpg",
      image: "/colorful-vegan-buddha-bowl.jpg",
      likes: 324,
      caption: "오늘의 비건 부다볼 🥗 신선한 채소와 퀴노아로 건강하게!",
      comments: 23,
      timeAgo: "2시간 전",
    },
    {
      id: 2,
      username: "그린라이프",
      avatar: "/green-lifestyle-avatar.jpg",
      image: "/plant-based-meal.jpg",
      likes: 198,
      caption: "플랜트베이스 식단으로 시작하는 하루 🌱",
      comments: 15,
      timeAgo: "5시간 전",
    },
    {
      id: 3,
      username: "채식요리",
      avatar: "/vegetarian-cooking-avatar.jpg",
      image: "/vegan-pasta.jpg",
      likes: 456,
      caption: "집에서 만든 비건 파스타 레시피 공유합니다 🍝",
      comments: 34,
      timeAgo: "8시간 전",
    },
  ])

  const [stories] = useState([
    { id: 1, username: "비건셰프", avatar: "/vegan-chef-avatar.jpg", hasStory: true },
    { id: 2, username: "그린라이프", avatar: "/green-lifestyle-avatar.jpg", hasStory: true },
    { id: 3, username: "채식요리", avatar: "/vegetarian-cooking-avatar.jpg", hasStory: true },
    { id: 4, username: "건강한밥상", avatar: "/healthy-table-avatar.jpg", hasStory: true },
    { id: 5, username: "비건베이킹", avatar: "/vegan-baking-avatar.jpg", hasStory: true },
  ])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">채커</h1>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="검색" className="w-64 pl-9 bg-secondary border-0" />
            </div>
            <Button variant="ghost" size="icon">
              <Home className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <Compass className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <PlusSquare className="h-6 w-6" />
            </Button>
            <Avatar className="h-8 w-8 cursor-pointer">
              <AvatarImage src="/vegan-chef-avatar.jpg" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stories */}
            <Card className="p-4 border-border">
              <div className="flex gap-4 overflow-x-auto pb-2">
                {stories.map((story) => (
                  <div key={story.id} className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary via-accent to-primary p-0.5">
                        <Avatar className="w-full h-full border-2 border-white">
                          <AvatarImage src={story.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{story.username[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                    <span className="text-xs text-foreground truncate max-w-[64px]">{story.username}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Posts */}
            {posts.map((post) => (
              <Card key={post.id} className="border-border overflow-hidden">
                {/* Post Header */}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={post.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{post.username[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">{post.username}</p>
                      <p className="text-xs text-muted-foreground">{post.timeAgo}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>

                {/* Post Image */}
                <div className="relative aspect-square">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Post Actions */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="icon" className="hover:text-destructive">
                        <Heart className="h-6 w-6" />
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

                  <div className="space-y-1">
                    <p className="font-semibold text-sm">좋아요 {post.likes}개</p>
                    <p className="text-sm">
                      <span className="font-semibold">{post.username}</span> {post.caption}
                    </p>
                    <button className="text-sm text-muted-foreground">댓글 {post.comments}개 모두 보기</button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      placeholder="댓글 달기..."
                      className="flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                    <Button variant="ghost" size="sm" className="text-primary font-semibold">
                      게시
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block space-y-6">
            {/* Profile Summary */}
            <Card className="p-4 border-border">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src="/vegan-chef-avatar.jpg" />
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-sm">내 계정</p>
                  <p className="text-xs text-muted-foreground">@my_account</p>
                </div>
                <Button variant="ghost" size="sm" className="text-primary font-semibold text-xs">
                  전환
                </Button>
              </div>
            </Card>

            {/* Suggestions */}
            <Card className="p-4 border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-muted-foreground">회원님을 위한 추천</h3>
                <Button variant="ghost" size="sm" className="text-xs font-semibold">
                  모두 보기
                </Button>
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`/vegan-user-.jpg?height=40&width=40&query=vegan user ${i}`} />
                      <AvatarFallback>U{i}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">채식러{i}</p>
                      <p className="text-xs text-muted-foreground">회원님을 위한 추천</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary font-semibold text-xs">
                      팔로우
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Footer */}
            <div className="text-xs text-muted-foreground space-y-2">
              <p>정보 · 도움말 · 홍보 센터 · API · 채용 정보</p>
              <p>개인정보처리방침 · 약관 · 위치 · 언어 · Meta Verified</p>
              <p className="pt-4">© 2025 CHAEKER FROM META</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
