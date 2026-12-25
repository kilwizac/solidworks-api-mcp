---
type: property
interface: ISMGussetFeatureData
member: DraftSideFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ISMGussetFeatureData.DraftSideFaces

Gets or sets whether to draft the side faces of this gusset.

## Signature

```csharp
System.Boolean DraftSideFaces {get; set;}
```

## Return Value

True to draft the gusset side faces, false to not

## Remarks

After setting this property to true, set ISMGussetFeatureData::DraftAngle.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)
