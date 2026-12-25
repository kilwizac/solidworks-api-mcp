---
type: method
interface: IGtol
member: SetCompositeFrame2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IGtol.SetCompositeFrame2

Sets whether to create a composite frame containing the specified GTol frame.

## Signature

```csharp
void SetCompositeFrame2(System.Boolean Composite, System.Int16 FrameNum)
```

## Parameters

- `Composite` (System.Boolean): True to create a composite frame, false to not (see Remarks)
- `FrameNum` (System.Int16): Index of GTol frame

## Remarks

If Composite is true, this method creates a composite frame containing adjacent GTol frames:
- Frame with index FrameNum.
- Frame directly below.

Both GTol frames must have the same symbol.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Create GTol Composite Frame (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_VB.htm)
- [Create GTol Composite Frame (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_VBNET.htm)
- [Create GTol Composite Frame (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gtol_Composite_Frame_Example_CSharp.htm)

## See Also

- `IGtol.GetCompositeFrame2`
