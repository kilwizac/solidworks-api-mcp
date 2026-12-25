---
type: property
interface: ICosmosMotionStudyProperties
member: WireFrameGraphics
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.WireFrameGraphics

Gets or sets whether to display the results as wireframe.

## Signature

```csharp
System.Boolean WireFrameGraphics {get; set;}
```

## Return Value

True to display results as wireframe, false to display the results rendered

## Remarks

If the result is set to rendered mode, result vectors may be completely or partially hidden on the screen by rendered model geometry. In wireframe mode, results vectors are always visible on top of the model display.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Motion Study Properties and Results (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Get_COSMOSMotion_Motion_Study_Properties_and_Results_Example_VB.htm)
