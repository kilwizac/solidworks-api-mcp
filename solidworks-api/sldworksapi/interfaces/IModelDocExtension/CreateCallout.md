---
type: method
interface: IModelDocExtension
member: CreateCallout
returns: Callout
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateCallout

Creates a callout independent of a selection.

## Signature

```csharp
Callout CreateCallout(System.Int32 NumberOfRows, System.Object Handler)
```

## Parameters

- `NumberOfRows` (System.Int32): Number of rows in the callout
- `Handler` (System.Object): Pointer to the event handler for the callout (ISwCalloutHandler)

## Return Value

Callout

## Remarks

This method allows you to create a callout independently of a selection. You can define the position of the callout using the ICallout::Position and ICallout::SetTargetPoint.

To create a callout dependent on a selection, use ISelectionMgr::CreateCallout2.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
