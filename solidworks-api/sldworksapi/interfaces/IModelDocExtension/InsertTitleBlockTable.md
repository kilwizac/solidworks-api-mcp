---
type: method
interface: IModelDocExtension
member: InsertTitleBlockTable
returns: TitleBlockTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertTitleBlockTable

Inserts a title block table in a part or assembly document.

## Signature

```csharp
TitleBlockTableAnnotation InsertTitleBlockTable(System.String TemplateName, System.Int32 X, System.Int32 Y)
```

## Parameters

- `TemplateName` (System.String): Fully qualified path and name of the title block table template
- `X` (System.Int32): x coordinate for upper-left corner of title block table
- `Y` (System.Int32): y coordinate for upper-left corner of title block table

## Return Value

Title block table annotation

## Remarks

Title block table templates have a filename extension of .sldtbt.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Title Block Tables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Title_Block_Tables_Example_VB6.htm)
- [Get Title Block Tables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Title_Block_Tables_Example_VBNET.htm)
- [Get Title Block Tables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Title_Block_Tables_Example_CSharp.htm)

## See Also

- `IModelDocExtension.InsertGeneralTableAnnotation`
