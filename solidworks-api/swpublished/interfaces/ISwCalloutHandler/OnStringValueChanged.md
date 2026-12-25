---
type: method
interface: ISwCalloutHandler
member: OnStringValueChanged
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwCalloutHandler.OnStringValueChanged

Allows access to and modifcation of text in a specific row in a callout.

## Signature

```csharp
System.Boolean OnStringValueChanged(System.Object pManipulator, System.Int32 RowID, System.String Text)
```

## Parameters

- `pManipulator` (System.Object): ICallout object whose text was edited
- `RowID` (System.Int32): Row in which the text was edi
- `Text` (System.String): New text of RowID

## Return Value

True to use updated text in RowID, false to use original text in RowID

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/swpublishedapi/Create_Multi-row_Callouts_Example_VB.htm)
