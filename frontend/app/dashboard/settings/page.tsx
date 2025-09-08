"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  User,
  Bell,
  Clock,
  DollarSign,
  Shield,
  Globe,
  Palette,
  Camera,
  Save,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import AnimatedBackground from "@/components/ui/animated-background";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <AnimatedBackground />

      <div className="flex h-screen">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col">
          <DashboardHeader />

          <motion.main
            className="flex-1 overflow-auto p-6 space-y-6"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                  Settings
                </h1>
                <p className="text-muted-foreground mt-2">
                  Manage your account and application preferences
                </p>
              </div>
            </div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              variants={staggerContainer}
            >
              {/* Profile Settings */}
              <motion.div
                className="lg:col-span-2 space-y-6"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                {/* Profile Information */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="h-5 w-5 mr-2 text-primary" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Avatar Section */}
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src="/avatars/01.png" alt="User" />
                        <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                          JD
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm">
                          <Camera className="h-4 w-4 mr-2" />
                          Change Photo
                        </Button>
                        <p className="text-xs text-muted-foreground">
                          JPG, GIF or PNG. Max size of 2MB.
                        </p>
                      </div>
                    </div>

                    {/* Profile Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          defaultValue="John"
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          defaultValue="Doe"
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          defaultValue="john@example.com"
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          defaultValue="+1 (555) 123-4567"
                          className="bg-background/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        className="bg-background/50 min-h-[100px]"
                        defaultValue="Experienced freelance designer with 5+ years in web and mobile design."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        defaultValue="San Francisco, CA"
                        className="bg-background/50"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Business Settings */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <DollarSign className="h-5 w-5 mr-2 text-primary" />
                      Business Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="defaultRate">Default Hourly Rate</Label>
                        <Input
                          id="defaultRate"
                          defaultValue="75"
                          className="bg-background/50"
                          type="number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Select defaultValue="usd">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="usd">USD ($)</SelectItem>
                            <SelectItem value="eur">EUR (€)</SelectItem>
                            <SelectItem value="gbp">GBP (£)</SelectItem>
                            <SelectItem value="cad">CAD ($)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        defaultValue="JD Design Studio"
                        className="bg-background/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        defaultValue="https://johndoe.design"
                        className="bg-background/50"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Time & Date Settings */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 mr-2 text-primary" />
                      Time & Date
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select defaultValue="pst">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select timezone" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="pst">
                              Pacific Standard Time
                            </SelectItem>
                            <SelectItem value="est">
                              Eastern Standard Time
                            </SelectItem>
                            <SelectItem value="utc">UTC</SelectItem>
                            <SelectItem value="cet">
                              Central European Time
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dateFormat">Date Format</Label>
                        <Select defaultValue="mdy">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select format" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                            <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                            <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="timeFormat">Time Format</Label>
                        <Select defaultValue="12h">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select format" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                            <SelectItem value="24h">24-hour</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="weekStart">Week Starts On</Label>
                        <Select defaultValue="sunday">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select day" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="sunday">Sunday</SelectItem>
                            <SelectItem value="monday">Monday</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Sidebar Settings */}
              <motion.div
                className="space-y-6"
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                {/* Appearance */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Palette className="h-5 w-5 mr-2 text-primary" />
                      Appearance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="theme">Theme</Label>
                      <ThemeToggle />
                    </div>
                    <Separator />
                    <div className="space-y-3">
                      <Label>Color Scheme</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Blue", "Purple", "Green"].map((color) => (
                          <Button
                            key={color}
                            variant="outline"
                            size="sm"
                            className="bg-background/50"
                          >
                            {color}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Notifications */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Bell className="h-5 w-5 mr-2 text-primary" />
                      Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        title: "Email Notifications",
                        description: "Receive project updates via email",
                        defaultChecked: true,
                      },
                      {
                        title: "Desktop Notifications",
                        description: "Show notifications in your browser",
                        defaultChecked: false,
                      },
                      {
                        title: "Timer Reminders",
                        description: "Remind to start/stop timer",
                        defaultChecked: true,
                      },
                      {
                        title: "Deadline Alerts",
                        description: "Notify about upcoming deadlines",
                        defaultChecked: true,
                      },
                    ].map((notification) => (
                      <div
                        key={notification.title}
                        className="flex items-center justify-between space-x-2"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            {notification.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {notification.description}
                          </p>
                        </div>
                        <Switch defaultChecked={notification.defaultChecked} />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Privacy & Security */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-primary" />
                      Privacy & Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                      >
                        Change Password
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                      >
                        Two-Factor Authentication
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                      >
                        Download Data
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-destructive hover:text-destructive"
                      >
                        Delete Account
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Save Changes */}
                <Card className="glass border-border/50">
                  <CardContent className="p-4">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
