---
type: property
interface: IAVIParameter
member: MotionBlur
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2016 SP0
categories: [documents]
readonly: false
---

# IAVIParameter.MotionBlur

Gets or sets whether to enable motion blur when saving an animation rendered using a ray-trace rendering engine.

## Signature

```csharp
System.Boolean MotionBlur {get; set;}
```

## Return Value

True to enable motion blur when saving an animation rendered using a ray-trace rendering engine, false to not (see Remarks)

## Remarks

A ray-trace rendering engine must be active to enable motion blur when saving an animation rendered using the engine.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IAVIParameter.BlurLength`
- `IAVIParameter.BlurOffset`
