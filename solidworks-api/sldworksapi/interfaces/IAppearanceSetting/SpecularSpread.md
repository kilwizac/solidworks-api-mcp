---
type: property
interface: IAppearanceSetting
member: SpecularSpread
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IAppearanceSetting.SpecularSpread

Gets or sets the blurriness of reflections on a surface.

## Signature

```csharp
System.Double SpecularSpread {get; set;}
```

## Return Value

0 <= specular_spread <= 1; valid only when IAppearanceSetting::Specular > 0 and IAppearanceSetting::SpecularColor > 0 (not black)

## Remarks

See SOLIDWORKS Help for more information about appearances.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
