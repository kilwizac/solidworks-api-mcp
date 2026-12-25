---
type: method
interface: IGtol
member: SetPTZHeight2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
---

# IGtol.SetPTZHeight2

Sets the projected tolerance zone for the specified frame and tolerance in this GTol.

## Signature

```csharp
System.Boolean SetPTZHeight2(System.Int32 FrameNumber, System.Int32 TolNumber, System.Boolean PtzDisplay, System.String PtzHt)
```

## Parameters

- `FrameNumber` (System.Int32): Frame number
- `TolNumber` (System.Int32): Tolerance number
- `PtzDisplay` (System.Boolean): True to display the projected zone tolerance, false to not
- `PtzHt` (System.String): Height of the projected tolerance zone

## Return Value

True if this method executed successfully, false if not

## Remarks

This method is valid only if this Gtol was created in a version of SOLIDWORKS earlier than 2022.

The projected tolerance zone (PTZ) displays in the first tolerance window of the first control frame of the GTol. If PtzHt is not empty, its value is displayed after the PTZ symbol, which is a P enclosed in a circle.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Insert GTol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_CSharp.htm)
- [Insert GTol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VBNET.htm)
- [Insert GTol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VB.htm)

## See Also

- `IGtol.GetPTZHeight2`
