---
type: property
interface: IUniversalJointMateFeatureData
member: JointPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IUniversalJointMateFeatureData.JointPoint

Gets or sets the joint point of this universal joint mate.

## Signature

```csharp
System.Object JointPoint {get; set;}
```

## Return Value

IVertex or ISketchPoint or IRefPoint

## Remarks

This property is valid only if IUniversalJointMateFeatureData::DefineJointPoint is true.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
