"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bell,
  MessageSquare,
  Star,
  Eye,
  CheckCircle,
  AlertCircle,
  Info,
  ExternalLink,
  X,
} from "lucide-react";

const notifications = [
  {
    id: 1,
    type: "review",
    title: "New client review received",
    message: "TechCorp Inc. left a 5-star review for your E-commerce project",
    time: "5 minutes ago",
    icon: Star,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    unread: true,
  },
  {
    id: 2,
    type: "portal",
    title: "Client portal viewed",
    message: "StartupXYZ viewed the Mobile App UI/UX project portal",
    time: "1 hour ago",
    icon: Eye,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    unread: true,
  },
  {
    id: 3,
    type: "completion",
    title: "Task completed",
    message: "Logo design task was marked as completed",
    time: "3 hours ago",
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    unread: false,
  },
  {
    id: 4,
    type: "deadline",
    title: "Deadline approaching",
    message: "E-commerce website milestone due in 2 days",
    time: "6 hours ago",
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    unread: true,
  },
  {
    id: 5,
    type: "message",
    title: "Client message",
    message: "Creative Agency sent a message about the brand package",
    time: "1 day ago",
    icon: MessageSquare,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    unread: false,
  },
];

export default function NotificationsPanel() {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <Card className="glass border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center">
              <Bell className="h-5 w-5 mr-2 text-primary" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 text-white">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Recent activity and updates
            </p>
          </div>
          <div className="flex space-x-1">
            <Button variant="ghost" size="sm">
              <CheckCircle className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              View All
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                className={`relative p-3 rounded-lg border transition-all duration-300 ${
                  notification.unread
                    ? "glass-strong border-primary/30 bg-primary/5"
                    : "glass border-border/30 hover:border-primary/20"
                }`}
                whileHover={{ scale: 1.01, x: 4 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {notification.unread && (
                  <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                )}

                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${notification.bgColor}`}>
                    <notification.icon
                      className={`h-4 w-4 ${notification.color}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">
                      {notification.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification.time}
                      </span>
                      <div className="flex items-center space-x-1">
                        {notification.unread && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                          >
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                Mark All Read
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                Settings
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
