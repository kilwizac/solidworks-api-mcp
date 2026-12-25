---
type: property
interface: IAVIParameter
member: BlurOffset
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2016 SP0
categories: [documents]
readonly: false
---

# IAVIParameter.BlurOffset

Gets or sets the position in time from where the ray-trace rendering engine samples its motion blur for the animation.

## Signature

```csharp
System.Int32 BlurOffset {get; set;}
```

## Return Value

| Value | Effect |
|---|---|
| 0 | Centers the motion blur on the current rendered frame |
| 100 | Moves the position forward one entire frame |
| -100 | Moves the position back one entire frame |

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Duplicate, Delete, and Create Motion Study (C#)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_CSharp.htm)
- [Duplicate, Delete, and Create Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VBNET.htm)
- [Duplicate, Delete, and Create Motion Study (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Duplicate,_Delete,_and_Create_Motion_Study_Example_VB.htm)

## See Also

- `IAVIParameter.BlurLength`
- `IAVIParameter.MotionBlur`
