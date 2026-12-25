---
type: property
interface: ISMGussetFeatureData
member: EdgeFilletRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ISMGussetFeatureData.EdgeFilletRadius

Gets or sets the fillet radius of edges in this flat-back gusset.

## Signature

```csharp
System.Double EdgeFilletRadius {get; set;}
```

## Return Value

Gusset edge fillet radius

## Remarks

This property is valid only if ISMGussetFeatureData::FilletGussetEdges is true and ISMGussetFeatureData::GussetType is set to 1.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
