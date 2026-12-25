---
type: property
interface: IAppearanceSetting
member: Specular
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IAppearanceSetting.Specular

Gets or sets the intensity of highlights on surfaces.

## Signature

```csharp
System.Double Specular {get; set;}
```

## Return Value

0 <= specular_value <= 1; valid only when IAppearanceSetting::SpecularSpread > 0

## Remarks

See SOLIDWORKS Help for more information about appearances.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
