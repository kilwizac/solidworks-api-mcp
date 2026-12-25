---
type: method
interface: IGtol
member: GetCompositeFrame2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IGtol.GetCompositeFrame2

Gets whether the GTol frame with the specified index is part of a composite frame.

## Signature

```csharp
System.Boolean GetCompositeFrame2(System.Int16 FrameNum)
```

## Parameters

- `FrameNum` (System.Int16): Index of GTol frame

## Return Value

True if GTol frame is part of a composite frame, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Create GTol Composite Frame (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_VB.htm)
- [Create GTol Composite Frame (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_VBNET.htm)
- [Create GTol Composite Frame (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_CSharp.htm)

## See Also

- `IGtol.SetCompositeFrame2`
