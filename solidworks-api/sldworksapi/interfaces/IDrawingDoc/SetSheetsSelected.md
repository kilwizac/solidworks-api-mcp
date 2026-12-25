---
type: method
interface: IDrawingDoc
member: SetSheetsSelected
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, drawings, selections, ui]
---

# IDrawingDoc.SetSheetsSelected

Sets the specified drawing sheets whose setups to modify.

## Signature

```csharp
void SetSheetsSelected(System.Object NewSheetList)
```

## Parameters

- `NewSheetList` (System.Object): Names of the drawing sheets whose setups to modify (see Remarks)

## Remarks

The first drawing sheet in the drawing is automatically included in NewSheetList and need not be specified.

After calling this method, call IDrawingDoc::SetupSheet6 to specify how to modify the setups of the specified drawing sheets.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Modify Multiple Drawing Sheets Setups (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Multiple_Drawing_Sheets_Setups_Example_CSharp.htm)
- [Modify Multiple Drawing Sheets Setups (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Multiple_Drawing_Sheets_Setups_Example_VBNET.htm)
- [Modify Multiple Drawing Sheets Setups (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Multiple_Drawing_Sheets_Setups_Example_VB.htm)
