"use client";

import React from "react";
import * as LucideIcons from "lucide-react";

interface IconProps {
    name: string;
    size?: number;
    className?: string;
    variant?: "outline" | "solid";
    title?: string;
}

const iconMap: Record<string, React.FC<any>> = {
    // Heroicons/User-style mapping to Lucide
    ArrowPathIcon: LucideIcons.RefreshCw,
    CheckIcon: LucideIcons.Check,
    XMarkIcon: LucideIcons.X,
    CheckCircleIcon: LucideIcons.CheckCircle2,
    LightBulbIcon: LucideIcons.Lightbulb,
    ClockIcon: LucideIcons.Clock,
    UsersIcon: LucideIcons.Users,
    UserGroupIcon: LucideIcons.Users,
    TrophyIcon: LucideIcons.Trophy,
    ArrowRightIcon: LucideIcons.ArrowRight,
    ArrowLeftIcon: LucideIcons.ArrowLeft,
    MagnifyingGlassIcon: LucideIcons.Search,
    UserCircleIcon: LucideIcons.UserCircle,
    QuestionMarkCircleIcon: LucideIcons.HelpCircle,
    AcademicCapIcon: LucideIcons.GraduationCap,
    BookOpenIcon: LucideIcons.BookOpen,
    HomeIcon: LucideIcons.Home,
    StarIcon: LucideIcons.Star,
    Bars3Icon: LucideIcons.Menu,
    ChatBubbleLeftRightIcon: LucideIcons.MessageSquare,
    PlayCircleIcon: LucideIcons.PlayCircle,
    PaperAirplaneIcon: LucideIcons.Send,
    BookmarkIcon: LucideIcons.Bookmark,
    DocumentTextIcon: LucideIcons.FileText,
    ArrowDownTrayIcon: LucideIcons.Download,
    DocumentIcon: LucideIcons.File,
    UserIcon: LucideIcons.User,
    EyeIcon: LucideIcons.Eye,
    EyeSlashIcon: LucideIcons.EyeOff,
    ScaleIcon: LucideIcons.Scale,
    BuildingLibraryIcon: LucideIcons.Building2,
    GlobeAltIcon: LucideIcons.Globe,
    ChartBarIcon: LucideIcons.BarChart3,
    BeakerIcon: LucideIcons.FlaskConical,
    SunIcon: LucideIcons.Sun,
    NewspaperIcon: LucideIcons.Newspaper,
    SparklesIcon: LucideIcons.Sparkles,
    BoltIcon: LucideIcons.Zap,
    ArrowTrendingUpIcon: LucideIcons.TrendingUp,
    EnvelopeIcon: LucideIcons.Mail,
    LockClosedIcon: LucideIcons.Lock,
    ExclamationCircleIcon: LucideIcons.AlertCircle,
    ShieldCheckIcon: LucideIcons.ShieldCheck,
    UserPlusIcon: LucideIcons.UserPlus,
    ClipboardDocumentListIcon: LucideIcons.ClipboardList,
    RocketLaunchIcon: LucideIcons.Rocket,
    ChevronRightIcon: LucideIcons.ChevronRight,
    ArrowRightStartOnRectangleIcon: LucideIcons.LogOut,
    FireIcon: LucideIcons.Flame,
    BellIcon: LucideIcons.Bell,
    BanknotesIcon: LucideIcons.Banknote,
    TruckIcon: LucideIcons.Train,
    MapPinIcon: LucideIcons.MapPin,
    CalendarIcon: LucideIcons.Calendar,
    FolderIcon: LucideIcons.Folder,
    BookIcon: LucideIcons.Book,
    PencilSquareIcon: LucideIcons.PenBox,
    RectangleGroupIcon: LucideIcons.LayoutGrid,
    CloudArrowUpIcon: LucideIcons.CloudUpload,
    CameraIcon: LucideIcons.Camera,
    TargetIcon: LucideIcons.Target,
    CheckBadgeIcon: LucideIcons.Verified,
};

export default function Icon({ name, size = 16, className, variant, title }: IconProps) {
    const LucideIcon = (iconMap as any)[name] || LucideIcons.HelpCircle;
    return (
        <LucideIcon
            size={size}
            className={className}
            aria-hidden={title ? undefined : "true"}
            role={title ? "img" : undefined}
            title={title}
        />
    );
}