---
type: property
interface: IAppearanceSetting
member: SpecularColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IAppearanceSetting.SpecularColor

Gets or sets the color of reflected highlights for a specular component.

## Signature

```csharp
System.Int32 SpecularColor {get; set;}
```

## Return Value

Color of reflected highlights; valid only when IAppearanceSetting::SpecularSpread > 0 and IAppearanceSetting::Specular > 0 (see Remarks)

## Remarks

specular_color = MAX(MIN(red_rgb_value,255),0) + MAX(MIN(green_rgb_value,255),0)*16*16 + MAX(MIN(blue_rgb_value,255),0)*16*16*16*16

See SOLIDWORKS Help for more information about appearances.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
