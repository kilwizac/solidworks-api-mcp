---
type: property
interface: ICosmosMotionStudyProperties
member: MakeAllMatesFlexible
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.MakeAllMatesFlexible

Gets or sets whether to make all mates flexible.

## Signature

```csharp
System.Boolean MakeAllMatesFlexible {get; set;}
```

## Return Value

True to make all mates flexible, false to not

## Remarks

Setting this property to true turns all mates in the assembly into bushings (spring and damper systems containing some slop). In most cases, turning mates into bushings increases the calculation time.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Motion Study Properties and Results (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Get_COSMOSMotion_Motion_Study_Properties_and_Results_Example_VB.htm)
