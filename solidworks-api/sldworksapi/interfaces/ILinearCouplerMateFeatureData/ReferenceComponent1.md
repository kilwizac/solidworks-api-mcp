---
type: property
interface: ILinearCouplerMateFeatureData
member: ReferenceComponent1
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# ILinearCouplerMateFeatureData.ReferenceComponent1

Gets or sets the reference component of the first mate entity of this linear coupler mate.

## Signature

```csharp
System.Object ReferenceComponent1 {get; set;}
```

## Return Value

Reference component 1

## Remarks

Use this property to set up the motion of the first mated component with respect to a reference component. If you do not set this property, motion is with respect to the assembly origin.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
