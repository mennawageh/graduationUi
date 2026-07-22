import { socialLinks } from "../../Data";

const Footer = () => {
  const socialMedia = socialLinks.map((item) => {
    const Icon = item.icon;

    return (
      <a href={item.url} key={item.id} className="hover:text-background transition  bg-secondary-ob p-1.5 rounded-4xl ">
        <Icon />
      </a>
    );
  });

  return (
    <div className=" flex justify-between  w-full px-16 py-10  ">
      <p className="text-secondary ">© 2025 Chromsphere All rights reserved.</p>
      <div className="flex gap-4 pr-5 text-lg">
        {socialMedia}
      </div>
    </div>
  );
};

export default Footer;