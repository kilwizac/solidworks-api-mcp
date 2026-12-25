---
type: method
interface: IModelView
member: CreateCallout
returns: Callout
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IModelView.CreateCallout

Creates a callout on this model view.

## Signature

```csharp
Callout CreateCallout(System.Int32 NumberOfRows, System.Object LpHandler)
```

## Parameters

- `NumberOfRows` (System.Int32): Number of rows in the callout
- `LpHandler` (System.Object): Pointer to ISwCalloutHandler

## Return Value

An ICallout object

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create a Callout in a Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_VB.htm)
- [Create a Callout in a Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_VBNET.htm)
- [Create a Callout in a Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Model_View_Callouts_Example_CSharp.htm)
