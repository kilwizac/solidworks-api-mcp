---
type: property
interface: ISketchPatternFeatureData
member: ReferencePoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
readonly: false
---

# ISketchPatternFeatureData.ReferencePoint

Gets or sets the reference point for this sketch pattern feature.

## Signature

```csharp
System.Object ReferencePoint {get; set;}
```

## Return Value

Reference point for this sketch pattern feature

## Remarks

This property is valid only if ISketchPatternFeatureData::GetReferencePointType does not return -1.

Before calling this property, call ISketchPatternFeatureData::AccessSelections or ISketchPatternFeatureData::IAccessSelections2 to access the reference point.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
