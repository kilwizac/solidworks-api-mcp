---
type: interface
interface: ICallout
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# ICallout

Allows add-in applications to manipulate single and multi-row callouts.

## Remarks

To create callouts, you must implement the ISwCalloutHandler interface.

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)

## Accessors

- `IModelView.CreateCallout`
- `IPropertyManagerPageSelectionbox.Callout`
- `ISelectData.Callout`
- IModelDocExtension::CreateCallout (independent of a selection)
- ISelectionMgr::CreateCallout2 (dependent on a selection)
