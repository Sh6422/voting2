import javax.swing.*;
import javax.swing.border.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.util.*;
import java.util.List;

// --- ১. ডাটা মডেল ---
class Member {
    String id, name, password, role, dept, session, contact;
    int age;
    boolean hasVoted = false;

    Member(String id, String name, String password, String role, String dept, String session, int age, String contact) {
        this.id = id; this.name = name; this.password = password;
        this.role = role; this.dept = dept; this.session = session;
        this.age = age; this.contact = contact;
    }
}

class Candidate extends Member {
    String post, status = "PENDING", goals = "No manifesto set yet."; 
    int votes = 0;

    Candidate(Member m, String post) {
        super(m.id, m.name, m.password, "CANDIDATE", m.dept, m.session, m.age, m.contact);
        this.post = post;
    }
}

// --- ২. মেইন অ্যাপ্লিকেশন ---
public class ModernUniversityElection extends JFrame {
    private CardLayout mainLayout = new CardLayout();
    private JPanel mainPanel = new JPanel(mainLayout);
    private CardLayout contentLayout = new CardLayout();
    private JPanel contentArea = new JPanel(contentLayout);

    private Map<String, Member> memberDB = new HashMap<>();
    private List<Candidate> candidates = new ArrayList<>();
    private List<String> availablePosts = new ArrayList<>(Arrays.asList("President", "General Secretary", "VP"));
    private Member currentUser;
    
    private String electionStatus = "UPCOMING"; 
    private String electionDuration = "Not Set Yet"; 
    private String officialWinner = "Election in Progress / Results Pending"; 

    // কালার প্যালেট
    Color bgDark = new Color(13, 17, 23);
    Color cardDark = new Color(22, 27, 34);
    Color electricOrange = new Color(255, 120, 0);
    Color softWhite = new Color(240, 246, 252);
    Color neonGreen = new Color(57, 255, 20);
    Color neonCyan = new Color(0, 217, 255);

    public ModernUniversityElection() {
        setTitle("🏛️ Digital Election Hub - University Pro");
        setSize(1300, 850);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLocationRelativeTo(null);

        // ডিফল্ট অ্যাডমিন
        memberDB.put("admin", new Member("admin", "University Admin", "admin123", "ADMIN", "Office", "N/A", 40, "admin@univ.edu"));

        setupSelectionScreen();
        setupLoginPages();
        setupRegister();
        
        add(mainPanel);
        mainLayout.show(mainPanel, "SELECT_PAGE");
        setVisible(true);
    }

    // --- ৩. সিলেকশন স্ক্রিন (Copyright সরানো হয়েছে) ---
    private void setupSelectionScreen() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBackground(bgDark);
        panel.setBorder(new EmptyBorder(60, 50, 40, 50));

        // মেইন টাইটেল
        JLabel title = new JLabel("UNIVERSITY DIGITAL ELECTION HUB", 0);
        title.setFont(new Font("Segoe UI", Font.BOLD, 52));
        title.setForeground(softWhite);
        panel.add(title, BorderLayout.NORTH);

        // পোর্টাল কার্ড কন্টেইনার
        JPanel container = new JPanel(new GridLayout(1, 3, 35, 0));
        container.setOpaque(false);
        container.setBorder(new EmptyBorder(60, 0, 60, 0));

        container.add(createModernPortalCard("ADMIN PORTAL", 
            "Election control, candidate approval, and real-time monitoring of all voting activities.", 
            electricOrange, "ADMIN_LOGIN"));

        container.add(createModernPortalCard("VOTER PORTAL", 
            "Secure student login for identity verification and digital ballot casting.", 
            neonGreen, "VOTER_LOGIN"));

        container.add(createModernPortalCard("CANDIDATE PORTAL", 
            "Manage your campaign, check application status, and view live election outcomes.", 
            neonCyan, "CANDIDATE_LOGIN"));

        panel.add(container, BorderLayout.CENTER);
        
        // ফুটার সেকশন (শুধুমাত্র Developed by রাখা হয়েছে)
        JPanel footerPanel = new JPanel(new FlowLayout(FlowLayout.CENTER));
        footerPanel.setOpaque(false);

        JLabel devBy = new JLabel("Developed by: Shahidul Islam, Md. Nayeem Uddin Peyal, Wahidul Islam", 0);
        devBy.setFont(new Font("Segoe UI", Font.ITALIC, 16));
        devBy.setForeground(new Color(150, 150, 150));

        footerPanel.add(devBy);
        panel.add(footerPanel, BorderLayout.SOUTH);

        mainPanel.add(panel, "SELECT_PAGE");
    }

    private JPanel createModernPortalCard(String title, String desc, Color themeColor, String target) {
        JPanel card = new JPanel();
        card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        card.setBackground(new Color(18, 22, 30));
        card.setBorder(new LineBorder(themeColor, 2));

        JLabel t = new JLabel(title);
        t.setFont(new Font("Arial", Font.BOLD, 30));
        t.setForeground(themeColor);
        t.setAlignmentX(0.5f);

        JLabel d = new JLabel("<html><center><p style='padding: 20px;'>" + desc + "</p></center></html>");
        d.setFont(new Font("Segoe UI", Font.PLAIN, 18));
        d.setForeground(new Color(180, 180, 180));
        d.setAlignmentX(0.5f);
        d.setMaximumSize(new Dimension(350, 200));

        JButton btn = createStyledBtn("ACCESS PORTAL", themeColor, Color.BLACK);
        btn.setFont(new Font("Arial", Font.BOLD, 16));
        btn.addActionListener(e -> mainLayout.show(mainPanel, target));

        card.add(Box.createRigidArea(new Dimension(0, 50)));
        card.add(t);
        card.add(Box.createRigidArea(new Dimension(0, 30)));
        card.add(d);
        card.add(Box.createVerticalGlue());
        card.add(btn);
        card.add(Box.createRigidArea(new Dimension(0, 60)));

        return card;
    }

    private void setupLoginPages() {
        mainPanel.add(createLoginUI("ADMIN"), "ADMIN_LOGIN");
        mainPanel.add(createLoginUI("VOTER"), "VOTER_LOGIN");
        mainPanel.add(createLoginUI("CANDIDATE"), "CANDIDATE_LOGIN");
    }

    private JPanel createLoginUI(String portalRole) {
        JPanel panel = new JPanel(new GridBagLayout()); panel.setBackground(bgDark);
        JPanel box = new JPanel(); box.setLayout(new BoxLayout(box, BoxLayout.Y_AXIS));
        box.setPreferredSize(new Dimension(450, 500)); box.setBackground(cardDark);
        box.setBorder(new EmptyBorder(40, 40, 40, 40));
        JTextField idF = createModernInput("Enter ID Number");
        JPasswordField passF = new JPasswordField();
        passF.setMaximumSize(new Dimension(350, 50)); passF.setBackground(bgDark); passF.setForeground(Color.WHITE);
        passF.setBorder(BorderFactory.createTitledBorder(new LineBorder(Color.GRAY), "Password", 0,0,null, Color.GRAY));
        JButton loginBtn = createStyledBtn("SIGN IN", electricOrange, softWhite);
        JButton backBtn = new JButton("GO BACK"); backBtn.setForeground(Color.GRAY);
        backBtn.addActionListener(e -> mainLayout.show(mainPanel, "SELECT_PAGE"));
        
        loginBtn.addActionListener(e -> {
            String id = idF.getText().trim(); String pass = new String(passF.getPassword());
            if(memberDB.containsKey(id) && memberDB.get(id).password.equals(pass)) {
                Member user = memberDB.get(id);
                if(user.role.equals(portalRole)) {
                    currentUser = user; 
                    initDashboard(); 
                    mainLayout.show(mainPanel, "DASH_PAGE");
                } else {
                    JOptionPane.showMessageDialog(this, "Access Denied: You are not authorized for " + portalRole + " portal!");
                }
            } else {
                JOptionPane.showMessageDialog(this, "Invalid ID or Password");
            }
        });
        
        box.add(new JLabel("<html><h2 style='color:white'>"+portalRole+" LOGIN</h2></html>")); box.add(idF); box.add(passF);
        box.add(Box.createRigidArea(new Dimension(0, 20))); box.add(loginBtn);
        if(portalRole.equals("VOTER")) {
            JButton reg = createStyledBtn("CREATE NEW ACCOUNT", Color.GREEN, Color.WHITE);
            reg.addActionListener(e -> mainLayout.show(mainPanel, "REG_PAGE")); box.add(reg);
        }
        box.add(backBtn); panel.add(box);
        return panel;
    }

    private void setupRegister() {
        JPanel panel = new JPanel(new GridBagLayout()); panel.setBackground(bgDark);
        JPanel box = new JPanel(); box.setLayout(new BoxLayout(box, BoxLayout.Y_AXIS));
        box.setPreferredSize(new Dimension(550, 750)); box.setBackground(cardDark);
        box.setBorder(new EmptyBorder(20, 40, 20, 40));
        JTextField name = createModernInput("Full Name"); JTextField dept = createModernInput("Department");
        JTextField age = createModernInput("Age"); JTextField contact = createModernInput("Mobile / Email");
        JTextField sess = createModernInput("Session"); JTextField id = createModernInput("Student ID");
        JTextField pass = createModernInput("Set Password");
        JButton regBtn = createStyledBtn("REGISTER NOW", Color.GREEN, Color.WHITE);
        JButton backBtn = createStyledBtn("BACK", Color.RED, Color.WHITE);
        regBtn.addActionListener(e -> {
            try {
                String sid = id.getText().trim();
                if(sid.isEmpty() || name.getText().isEmpty()) throw new Exception();
                memberDB.put(sid, new Member(sid, name.getText(), pass.getText(), "VOTER", dept.getText(), sess.getText(), Integer.parseInt(age.getText()), contact.getText()));
                JOptionPane.showMessageDialog(this, "Registration Success!"); mainLayout.show(mainPanel, "SELECT_PAGE");
            } catch(Exception ex) { JOptionPane.showMessageDialog(this, "Invalid Info!"); }
        });
        backBtn.addActionListener(e -> mainLayout.show(mainPanel, "SELECT_PAGE"));
        box.add(new JLabel("<html><h2 style='color:white'>Student Registration</h2></html>"));
        box.add(name); box.add(dept); box.add(age); box.add(contact); box.add(sess); box.add(id); box.add(pass);
        box.add(Box.createRigidArea(new Dimension(0, 20))); box.add(regBtn); box.add(backBtn);
        panel.add(box); mainPanel.add(panel, "REG_PAGE");
    }

    private void initDashboard() {
        JPanel dashPanel = new JPanel(new BorderLayout());
        JPanel sidebar = new JPanel(new BorderLayout());
        sidebar.setPreferredSize(new Dimension(280, 800)); sidebar.setBackground(new Color(21, 26, 33));
        sidebar.setBorder(new EmptyBorder(30, 20, 30, 20));
        JPanel nav = new JPanel(); nav.setLayout(new BoxLayout(nav, BoxLayout.Y_AXIS)); nav.setOpaque(false);
        
        String[] menu;
        if(currentUser.role.equals("ADMIN")) 
            menu = new String[]{"🏠 Home", "⚙️ Election Phase", "✅ Approve Candidates", "➕ Manage Posts", "📊 Results"};
        else if(currentUser.role.equals("CANDIDATE")) 
            menu = new String[]{"🏠 Home", "🗳️ Ballot Box", "🎯 My Goals", "📊 Results"}; 
        else // VOTER
            menu = new String[]{"🏠 Home", "🗳️ Ballot Box", "📝 Apply Candidate", "📊 Results"};

        for (String m : menu) {
            JButton btn = new JButton(m); btn.setMaximumSize(new Dimension(240, 45));
            btn.setBackground(electricOrange); btn.setForeground(Color.WHITE); btn.setOpaque(true); btn.setBorderPainted(false);
            btn.addActionListener(e -> { refreshContent(); contentLayout.show(contentArea, m); });
            nav.add(btn); nav.add(Box.createRigidArea(new Dimension(0, 12)));
        }
        JButton logoutBtn = new JButton("LOGOUT SYSTEM 🚪");
        logoutBtn.setBackground(Color.YELLOW); logoutBtn.setForeground(Color.BLACK);
        logoutBtn.setOpaque(true); logoutBtn.setBorderPainted(false);
        logoutBtn.setFont(new Font("Arial", Font.BOLD, 15));
        logoutBtn.addActionListener(e -> mainLayout.show(mainPanel, "SELECT_PAGE"));
        sidebar.add(nav, BorderLayout.CENTER); sidebar.add(logoutBtn, BorderLayout.SOUTH);
        refreshContent();
        dashPanel.add(sidebar, BorderLayout.WEST); dashPanel.add(contentArea, BorderLayout.CENTER);
        mainPanel.add(dashPanel, "DASH_PAGE");
    }

    private void refreshContent() {
        contentArea.removeAll();
        setupDashboardHome(); setupElectionControl(); setupManagePosts();
        setupCandidateApply(); setupBallotBox(); setupAdminApproval(); setupResults();
        setupCandidateGoalPage();
        contentArea.revalidate(); contentArea.repaint();
    }

    private JPanel createHeaderBox(String text) {
        JPanel p = new JPanel(new GridBagLayout()); p.setPreferredSize(new Dimension(900, 70));
        p.setBackground(new Color(40, 45, 55)); p.setBorder(new LineBorder(Color.WHITE, 1));
        JLabel label = new JLabel(text, 0); label.setFont(new Font("Arial", Font.BOLD, 22)); label.setForeground(Color.WHITE);
        p.add(label); return p;
    }

    private void setupDashboardHome() {
        JPanel p = new JPanel(); p.setLayout(new BoxLayout(p, BoxLayout.Y_AXIS)); p.setBackground(bgDark);
        p.setBorder(new EmptyBorder(20, 40, 40, 40));
        p.add(createHeaderBox("DASHBOARD HOME - WELCOME " + currentUser.name.toUpperCase()));
        p.add(Box.createRigidArea(new Dimension(0, 40)));
        JPanel infoCard = new JPanel(); infoCard.setLayout(new BoxLayout(infoCard, BoxLayout.Y_AXIS));
        infoCard.setBackground(cardDark); infoCard.setBorder(new CompoundBorder(new LineBorder(electricOrange, 1), new EmptyBorder(30, 30, 30, 30)));
        infoCard.setMaximumSize(new Dimension(850, 400));
        String info = "<html><div style='color:white; font-size:14px;'>"
                + "<h2 style='color:#FF7800;'>🗳️ Election Guidelines</h2>"
                + "<p style='color:#00D9FF; font-size:16px;'>⏰ <b>Election Time:</b> " + electionDuration + "</p><br>"
                + "<b>✔️ Rule 1:</b> One student, one vote.<br><b>🚫 Rule 2:</b> Once voted, it cannot be changed.<br><b>🔍 Rule 3:</b> Check candidate manifesto before voting."
                + "</div></html>";
        infoCard.add(new JLabel(info)); p.add(infoCard);
        contentArea.add(p, "🏠 Home");
    }

    private void setupCandidateGoalPage() {
        JPanel p = new JPanel(new GridBagLayout()); p.setBackground(bgDark);
        if(!currentUser.role.equals("CANDIDATE")) { contentArea.add(p, "🎯 My Goals"); return; }
        JPanel card = new JPanel(); card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        card.setBackground(cardDark); card.setBorder(new LineBorder(softWhite));
        card.setPreferredSize(new Dimension(600, 400));
        card.setBorder(new EmptyBorder(20,20,20,20));

        JTextArea goalInput = new JTextArea(8, 20);
        goalInput.setLineWrap(true); goalInput.setWrapStyleWord(true);
        goalInput.setBackground(new Color(30, 35, 45)); goalInput.setForeground(Color.WHITE);
        goalInput.setFont(new Font("Arial", Font.PLAIN, 16));
        goalInput.setBorder(new TitledBorder(new LineBorder(Color.GRAY), "Write Your Election Manifesto", 0,0,null, Color.WHITE));
        
        for(Candidate c : candidates) { if(c.id.equals(currentUser.id)) goalInput.setText(c.goals); }

        JButton saveBtn = createStyledBtn("SAVE MANIFESTO", Color.GREEN, Color.BLACK);
        saveBtn.addActionListener(e -> {
            for(Candidate c : candidates) {
                if(c.id.equals(currentUser.id)) {
                    c.goals = goalInput.getText();
                    JOptionPane.showMessageDialog(this, "Manifesto Updated!");
                }
            }
        });
        
        card.add(new JLabel("<html><h2 style='color:white'>🎯 SET YOUR ELECTION GOALS</h2></html>"));
        card.add(Box.createRigidArea(new Dimension(0, 20))); 
        card.add(new JScrollPane(goalInput));
        card.add(Box.createRigidArea(new Dimension(0, 20))); card.add(saveBtn);
        p.add(card); contentArea.add(p, "🎯 My Goals");
    }

    private void setupCandidateApply() {
        JPanel p = new JPanel(new GridBagLayout()); 
        p.setBackground(bgDark);
        if(!currentUser.role.equals("VOTER")) { contentArea.add(p, "📝 Apply Candidate"); return; }

        JPanel outerCard = new JPanel();
        outerCard.setLayout(new BoxLayout(outerCard, BoxLayout.Y_AXIS));
        outerCard.setBackground(cardDark);
        outerCard.setBorder(new CompoundBorder(new LineBorder(Color.WHITE, 1), new EmptyBorder(30, 40, 30, 40)));
        outerCard.setPreferredSize(new Dimension(750, 550));

        JPanel headerBox = new JPanel(new GridBagLayout());
        headerBox.setBackground(new Color(40, 45, 55));
        headerBox.setBorder(new LineBorder(softWhite));
        headerBox.setMaximumSize(new Dimension(650, 100));
        JLabel titleLabel = new JLabel("APPLY FOR CANDIDACY", 0);
        titleLabel.setFont(new Font("Arial", Font.BOLD, 28));
        titleLabel.setForeground(softWhite);
        headerBox.add(titleLabel);

        JLabel instructions = new JLabel("<html><center><p style='color:yellow; font-size:18px; font-weight:bold;'>"
                + "To apply as a candidate, you must fulfill the following criteria:</p><br>"
                + "<p style='color:white; font-size:17px; font-weight:bold;'>"
                + "1. Not currently holding any other post<br>"
                + "2. CGPA must be 3.0 or above<br>"
                + "3. Must have leadership experience</p></center></html>");
        instructions.setAlignmentX(0.5f);

        JComboBox<String> postCombo = new JComboBox<>(availablePosts.toArray(new String[0]));
        postCombo.setMaximumSize(new Dimension(400, 40));
        postCombo.setAlignmentX(0.5f);

        JCheckBox agreeCheck = new JCheckBox("I fulfill all the requirements mentioned above");
        agreeCheck.setForeground(Color.WHITE); agreeCheck.setOpaque(false);
        JButton submitBtn = createStyledBtn("SUBMIT APPLICATION", electricOrange, Color.WHITE);
        submitBtn.addActionListener(e -> {
            if(agreeCheck.isSelected()){
                candidates.add(new Candidate(currentUser, (String) postCombo.getSelectedItem()));
                JOptionPane.showMessageDialog(this, "Application Submitted!");
            } else JOptionPane.showMessageDialog(this, "Please agree to the terms and conditions!");
        });

        outerCard.add(headerBox); outerCard.add(Box.createRigidArea(new Dimension(0, 40)));
        outerCard.add(instructions); outerCard.add(Box.createRigidArea(new Dimension(0, 40)));
        outerCard.add(postCombo); outerCard.add(Box.createRigidArea(new Dimension(0, 15)));
        outerCard.add(agreeCheck); outerCard.add(Box.createRigidArea(new Dimension(0, 20)));
        outerCard.add(submitBtn); p.add(outerCard);
        contentArea.add(p, "📝 Apply Candidate");
    }

    private void setupBallotBox() {
        JPanel p = new JPanel(); p.setLayout(new BoxLayout(p, BoxLayout.Y_AXIS)); p.setBackground(bgDark);
        p.add(createHeaderBox("SECURE BALLOT BOX"));
        JPanel grid = new JPanel(new FlowLayout(FlowLayout.CENTER, 20, 20)); grid.setOpaque(false);
        if(!electionStatus.equals("ONGOING")) {
            JLabel msg = new JLabel("VOTING IS CURRENTLY CLOSED");
            msg.setForeground(Color.RED); msg.setFont(new Font("Arial", Font.BOLD, 25)); p.add(msg);
        } else if(currentUser.hasVoted) {
            JLabel msg = new JLabel("YOU HAVE ALREADY VOTED!");
            msg.setForeground(neonGreen); msg.setFont(new Font("Arial", Font.BOLD, 25)); p.add(msg);
        } else {
            for(Candidate c : candidates) {
                if(c.status.equals("APPROVED")) {
                    JPanel card = new JPanel(); card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
                    card.setPreferredSize(new Dimension(350, 250)); card.setBackground(cardDark);
                    card.setBorder(new LineBorder(neonCyan, 2));
                    JLabel n = new JLabel(c.name + " (" + c.post + ")"); 
                    n.setForeground(Color.WHITE); n.setFont(new Font("Arial", Font.BOLD, 18)); n.setAlignmentX(0.5f);
                    JLabel gLabel = new JLabel("Manifesto/Goal:"); gLabel.setForeground(electricOrange); gLabel.setAlignmentX(0.5f);
                    JTextArea gArea = new JTextArea(c.goals); 
                    gArea.setEditable(false); gArea.setLineWrap(true); gArea.setWrapStyleWord(true);
                    gArea.setBackground(cardDark); gArea.setForeground(Color.YELLOW);
                    JScrollPane gScroll = new JScrollPane(gArea); gScroll.setBorder(null);
                    gScroll.setPreferredSize(new Dimension(300, 80));
                    JButton vBtn = createStyledBtn("CAST VOTE", neonGreen, Color.BLACK);
                    vBtn.addActionListener(e -> { 
                        c.votes++; currentUser.hasVoted = true; 
                        JOptionPane.showMessageDialog(this, "Vote Cast Successfully for " + c.name); refreshContent(); 
                    });
                    card.add(Box.createRigidArea(new Dimension(0, 10))); card.add(n); 
                    card.add(gLabel); card.add(gScroll); card.add(vBtn); grid.add(card);
                }
            }
        }
        p.add(new JScrollPane(grid)); contentArea.add(p, "🗳️ Ballot Box");
    }

    private void setupElectionControl() {
        JPanel p = new JPanel(new GridBagLayout()); p.setBackground(bgDark);
        if(!currentUser.role.equals("ADMIN")) { contentArea.add(p, "⚙️ Election Phase"); return; }
        JPanel card = new JPanel(); card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        card.setBackground(cardDark); card.setBorder(new EmptyBorder(40, 50, 40, 50));
        JComboBox<String> combo = new JComboBox<>(new String[]{"UPCOMING", "ONGOING", "FINISHED"});
        JTextField timeF = createModernInput("Duration (10AM-4PM)");
        JTextField winnerF = createModernInput("Submit Winner Name");
        JButton btn = createStyledBtn("UPDATE SYSTEM", electricOrange, Color.WHITE);
        btn.addActionListener(e -> {
            electionStatus = (String) combo.getSelectedItem(); electionDuration = timeF.getText();
            if(!winnerF.getText().isEmpty()) officialWinner = winnerF.getText();
            JOptionPane.showMessageDialog(this, "System Updated!"); refreshContent();
        });
        card.add(new JLabel("<html><b style='color:white'>Election State & Winner:</b></html>"));
        card.add(combo); card.add(timeF); card.add(winnerF); card.add(btn);
        p.add(card); contentArea.add(p, "⚙️ Election Phase");
    }

    private void setupResults() {
        JPanel p = new JPanel(); p.setLayout(new BoxLayout(p, BoxLayout.Y_AXIS)); p.setBackground(bgDark);
        p.setBorder(new EmptyBorder(20, 40, 40, 40));
        p.add(createHeaderBox("ELECTION RESULTS"));
        if(currentUser.role.equals("ADMIN")) {
            String[] cols = {"Name", "Post", "Votes"}; DefaultTableModel model = new DefaultTableModel(cols, 0);
            for(Candidate c : candidates) if(c.status.equals("APPROVED")) model.addRow(new Object[]{c.name, c.post, c.votes});
            JTable t = new JTable(model); JScrollPane sp = new JScrollPane(t);
            sp.setMaximumSize(new Dimension(900, 400)); p.add(sp);
        } else {
            JPanel winBox = new JPanel(new GridBagLayout()); winBox.setBackground(Color.WHITE);
            winBox.setMaximumSize(new Dimension(700, 250)); winBox.setBorder(new LineBorder(electricOrange, 3));
            String displayMsg;
            if (electionStatus.equals("FINISHED")) {
                if (officialWinner.equalsIgnoreCase(currentUser.name)) {
                    displayMsg = "<html><center><h1 style='color:green; font-size:24px;'>🎉 CONGRATULATIONS " + currentUser.name.toUpperCase() + "! 🎉</h1>"
                            + "<h2 style='color:blue;'>You are the Official Winner!</h2></center></html>";
                } else if (currentUser.role.equals("CANDIDATE")) {
                    displayMsg = "<html><center><h1 style='color:red; font-size:22px;'>Better luck next time, " + currentUser.name + "!</h1>"
                            + "<h2 style='color:black;'>Official Winner: <span style='color:blue;'>" + officialWinner + "</span></h2></center></html>";
                } else {
                    displayMsg = "<html><center><h1 style='color:black;'>Official Winner</h1><h2 style='color:blue;'>" + officialWinner + "</h2></center></html>";
                }
            } else { displayMsg = "<html><center><h2 style='color:gray;'>Election in Progress</h2><p>Results Pending...</p></center></html>"; }
            JLabel lbl = new JLabel(displayMsg); winBox.add(lbl); p.add(winBox);
        }
        contentArea.add(p, "📊 Results");
    }

    private void setupManagePosts() {
        JPanel p = new JPanel(new GridBagLayout()); p.setBackground(bgDark);
        if(!currentUser.role.equals("ADMIN")) { contentArea.add(p, "➕ Manage Posts"); return; }
        JPanel card = new JPanel(); card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        card.setBackground(cardDark); card.setBorder(new EmptyBorder(30, 40, 30, 40));
        JTextField input = createModernInput("New Post Title");
        JButton btn = createStyledBtn("ADD POST", Color.GREEN, Color.BLACK);
        btn.addActionListener(e -> { if(!input.getText().isEmpty()){ availablePosts.add(input.getText()); JOptionPane.showMessageDialog(this, "Added!"); } });
        card.add(input); card.add(btn); p.add(card);
        contentArea.add(p, "➕ Manage Posts");
    }

    private void setupAdminApproval() {
        JPanel p = new JPanel(new BorderLayout()); p.setBackground(bgDark);
        if(!currentUser.role.equals("ADMIN")) { contentArea.add(p, "✅ Approve Candidates"); return; }
        p.add(createHeaderBox("PENDING APPROVALS"), BorderLayout.NORTH);
        String[] cols = {"ID", "Name", "Post", "Status"}; DefaultTableModel model = new DefaultTableModel(cols, 0);
        for(Candidate c : candidates) model.addRow(new Object[]{c.id, c.name, c.post, c.status});
        JTable table = new JTable(model); p.add(new JScrollPane(table), BorderLayout.CENTER);
        JButton btn = createStyledBtn("APPROVE CANDIDATE", Color.GREEN, Color.BLACK);
        btn.addActionListener(e -> { 
            int r = table.getSelectedRow(); 
            if(r != -1){ 
                String cid = (String) model.getValueAt(r, 0);
                candidates.get(r).status = "APPROVED"; 
                if(memberDB.containsKey(cid)) { memberDB.get(cid).role = "CANDIDATE"; }
                JOptionPane.showMessageDialog(this, "Candidate Approved!"); refreshContent(); 
            }
        });
        p.add(btn, BorderLayout.SOUTH); contentArea.add(p, "✅ Approve Candidates");
    }

    private JTextField createModernInput(String hint) {
        JTextField f = new JTextField(); f.setMaximumSize(new Dimension(350, 50));
        f.setBackground(bgDark); f.setForeground(Color.WHITE);
        f.setBorder(BorderFactory.createTitledBorder(new LineBorder(Color.GRAY), hint, 0, 0, null, Color.LIGHT_GRAY));
        return f;
    }

    private JButton createStyledBtn(String text, Color bg, Color fg) {
        JButton b = new JButton(text); b.setBackground(bg); b.setForeground(fg);
        b.setOpaque(true); b.setBorderPainted(false); b.setAlignmentX(0.5f);
        b.setMaximumSize(new Dimension(280, 45)); return b;
    }

    public static void main(String[] args) { SwingUtilities.invokeLater(() -> new ModernUniversityElection()); }

}
}
