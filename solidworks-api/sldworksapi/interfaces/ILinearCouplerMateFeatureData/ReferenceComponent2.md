---
type: property
interface: ILinearCouplerMateFeatureData
member: ReferenceComponent2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# ILinearCouplerMateFeatureData.ReferenceComponent2

Gets or sets the reference component of the second mate entity of this linear/linear coupler mate.

## Signature

```csharp
System.Object ReferenceComponent2 {get; set;}
```

## Return Value

Reference component 2

## Remarks

Use this property to set up the motion of the second mated component with respect to a reference component. If you do not set this property, motion is with respect to the assembly origin.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
