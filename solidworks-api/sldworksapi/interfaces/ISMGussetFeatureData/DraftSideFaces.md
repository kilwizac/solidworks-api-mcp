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

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.
