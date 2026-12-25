---
type: method
interface: IModelDocExtension
member: HasDesignTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.HasDesignTable

Gets whether a document has a design table.

## Signature

```csharp
System.Boolean HasDesignTable()
```

## Return Value

True if document has a design table, false if not (see Remarks)

## Remarks

This method always returns false for drawing documents because in drawing documents the design table is attached to the drawing view and not the document. Use IView::HasDesignTable to determine if a drawing view in a drawing document has a design table.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Delete Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Design_Table_Example_VB.htm)
