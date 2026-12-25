---
type: interface
interface: IGtolFrame
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame

Allows access to indicators and XML strings for symbols in a Gtol feature control frame.

## Remarks

A geometric tolerance symbol adds geometric tolerances to parts and drawings using feature control frames.

This interface extends IGtol by supporting the new SOLIDWORKS 2022 Gtol architecture and providing the ability to specify Gtol frames using XML:
- Left of Gtol you can add a single line of text and symbol (first frame only).
- Above Gtol you can add multi-line text and symbol (top frame only).
- Right of Gtol there can be indicator, datum, or text box. Multiple indicators are supported, but any text box must be at the end of the list of indicators. Text box can have only one line and symbol.
- Below Gtol there can be additional frames, text, between instruction, from-to instruction, separate requirement label (bottom frame only).

For more information, see the SOLIDWORKS Design user-interface help > Detailing and Drawings > Annotations > Symbols > Geometric Tolerance Symbols topic.

## Availability

Listed as new in SOLIDWORKS 2023 SP0 by the release notes.

## Examples

- [Get Gtol Frame Information (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gtol_Frame_Information_Example_VBNET.htm)
- [Get Gtol Frame Information (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gtol_Frame_Information_Example_CSharp.htm)
- [Example on the help page of IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)

## Accessors

- `IGtol.GetFrame`
