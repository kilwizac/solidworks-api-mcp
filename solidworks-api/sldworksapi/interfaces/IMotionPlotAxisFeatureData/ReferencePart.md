---
type: property
interface: IMotionPlotAxisFeatureData
member: ReferencePart
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, features, parts]
readonly: false
---

# IMotionPlotAxisFeatureData.ReferencePart

Gets or sets the result component.

## Signature

```csharp
Component2 ReferencePart {get; set;}
```

## Return Value

Result component

## Remarks

A component is one of the vector elements. To define a vector, you need to specify a coordinate frame. You can select a part or a subassembly to define the vector with regards to the origin coordinate system of the selected part or subassembly. If nothing is selected, then the top assembly's coordinate system is used to define the vector.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
