---
type: property
interface: ISheet
member: TitleBlock
returns: TitleBlock
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
readonly: true
---

# ISheet.TitleBlock

Gets the title block in this sheet.

## Signature

```csharp
TitleBlock TitleBlock {get;}
```

## Return Value

Title block in this sheet

## Remarks

Only one title block can exist in a sheet. This property gets that title block, if it exists.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)
