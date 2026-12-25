---
type: method
interface: ISelectionMgr
member: CreateCallout2
returns: Callout
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, selections]
---

# ISelectionMgr.CreateCallout2

Creates a callout for the selection.

## Signature

```csharp
Callout CreateCallout2(System.Int32 NumberOfRows, System.Object LpHandler)
```

## Parameters

- `NumberOfRows` (System.Int32): Number of rows in the callout
- `LpHandler` (System.Object): Pointer to the event handler for the callout (ISwCalloutHandler)

## Return Value

Callout

## Remarks

To create a callout independent of a selection, use IModelDocExtension::CreateCallout.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)

## See Also

- `ISelectionMgr.SetCallout`
