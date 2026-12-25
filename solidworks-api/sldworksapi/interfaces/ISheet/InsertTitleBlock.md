---
type: method
interface: ISheet
member: InsertTitleBlock
returns: TitleBlock
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
---

# ISheet.InsertTitleBlock

Inserts a title block into this drawing sheet.

## Signature

```csharp
TitleBlock InsertTitleBlock(System.Object Notes)
```

## Parameters

- `Notes` (System.Object): Array of notes or nothing (see Remarks)

## Return Value

Title block

## Remarks

The Notes parameter can contain one or more more notes or nothing. If the Notes parameter contains a note, or notes, then the note, or notes, is expected to be a Dispatch pointer, or pointers, to the INote object, or objects, to include as part of the title block being created.

Only one title block can exist in a sheet.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)

## See Also

- `ISheet.TitleBlock`
