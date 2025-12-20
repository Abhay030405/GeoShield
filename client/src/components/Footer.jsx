import { ExternalLink, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const affiliations = [
    {
      name: "University of Sannio",
      location: "Benevento, Italy",
    },
    {
      name: "MNNIT Allahabad",
      location: "Prayagraj, India",
    },
    {
      name: "Myanmar Institute of IT",
      location: "Mandalay, Myanmar",
    },
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">LD</span>
              </div>
              <span className="font-display font-semibold text-xl text-background">
                LandslideAI
              </span>
            </div>
            <p className="font-body text-background/70 leading-relaxed max-w-md mb-6">
              A novel Mask R-CNN based method for improved landslide detection, 
              combining deep learning with transfer learning for accurate results 
              with minimal training data.
            </p>
            <div className="flex items-center gap-2 text-background/60 font-body text-sm">
              <ExternalLink className="w-4 h-4" />
              <span>IEEE Publication 2020</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-background mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Overview", "Methodology", "Results", "Tools"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-body text-background/70 hover:text-secondary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Affiliations */}
          <div>
            <h4 className="font-display font-bold text-lg text-background mb-4">
              Research Affiliations
            </h4>
            <ul className="space-y-4">
              {affiliations.map((aff, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-body text-background/90 block">{aff.name}</span>
                    <span className="font-body text-background/60 text-sm">{aff.location}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Authors */}
        <div className="border-t border-background/10 pt-8 mb-8">
          <h4 className="font-display font-bold text-background mb-4 text-center">
            Research Authors
          </h4>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              "Silvia Liberata Ullo",
              "Amrita Mohan",
              "Alessandro Sebastianelli",
              "Shaik Ejaz Ahamed",
              "Basant Kumar",
              "Ramji Dwivedi",
              "G. R. Sinha",
            ].map((author, idx) => (
              <span key={idx} className="font-body text-background/70 text-sm">
                {author}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-background/10 pt-8 text-center">
          <p className="font-body text-background/50 text-sm">
            © 2020 IEEE. Research paper reference: arXiv:2010.01499v1
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
