export interface Projects {
    id:                  number;
    name:                string;
    images?:             Image[];
    tecnologies:         string[];
    description:         DescriptionClass ;
    coworker?:           Coworker;
    githubLink?:         string;
    defaultCredentials?: DefaultCredentials;
    liveLink?:           string;
    inspiration?:           Inspiration;
}


export interface Coworker {
    namedev:     string;
    linkedin: string;
}

export interface Inspiration {
    namedev:     string;
    linkedin: string;
    nameproject: string
    project: string
}

export interface DefaultCredentials {
    username: string;
    password: string;
}

export interface ImageWithCaption {
    src:     string;
    caption: string;
}

export interface DescriptionClass {
    presentacion: string;
    problema:     string;
    solucion:     string;
}


export type GalleryWithLightboxProps = {
    images: ImageWithCaption[];
};