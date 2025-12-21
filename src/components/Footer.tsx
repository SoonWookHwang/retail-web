export default function Footer() {
    return (
        <footer className="border-t bg-background py-4 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Retail Portfolio. All rights reserved.
        </footer>
    );
}
