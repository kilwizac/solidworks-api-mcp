---
type: method
interface: IModelDoc2
member: GetDesignTable
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetDesignTable

Gets the design table associated with this part or assembly document.

## Signature

```csharp
System.Object GetDesignTable()
```

## Return Value

Design table

## Remarks

If you call this method from a drawing document, null or Nothing is returned.

To access design tables from a drawing document you must get the IModelDoc2 object associated with a particular drawing view and then call this method from that IModelDoc2 object. To determine if a drawing view has a design table associated with it, use IView::HasDesignTable.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Row to Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Row_to_Design_Table_Example_VB.htm)
- [Get Excel Design Table Worksheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Excel_Design_Table_Worksheet_Example_VB.htm)
- [Get or Set Whether Edits Update Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_or_Set_Whether_Edits_Update_Design_Table_Example_VB.htm)
- [Get Design Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_CSharp.htm)
- [Get Design Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VBNET.htm)
- [Get Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VB.htm)

## See Also

- `IModelDoc2.CloseFamilyTable`
- `IModelDoc2.DeleteDesignTable`
- `IModelDoc2.InsertFamilyTableEdit`
- `IModelDoc2.InsertFamilyTableNew`
- `IModelDoc2.InsertFamilyTableOpen`
- `IModelDocExtension.HasDesignTable`
- `IModelDoc2.IGetDesignTable`
- `IDesignTable`
