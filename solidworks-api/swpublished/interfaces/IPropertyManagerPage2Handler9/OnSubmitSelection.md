---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSubmitSelection
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnSubmitSelection

Called when a selection is made, which allows the add-in to accept or reject the selection.

## Signature

```csharp
System.Boolean OnSubmitSelection(System.Int32 Id, System.Object Selection, System.Int32 SelType, out System.String ItemText)
```

## Parameters

- `Id` (System.Int32): ID of the active selection box, where this selection is being made
- `Selection` (System.Object): Object being selected
- `SelType` (System.Int32): Entity type of the selection as defined in swSelectType_e
- `ItemText` (System.String): Item for selection list box (see Remarks)

## Return Value

True if the selection is accepted, false if the selection is rejected

## Remarks

If writing a macro, you must set this method to true for the user to select something (see the example section). If this method is not set to true, then the user cannot select anything. This method is set to false by default.

This method is called by SOLIDWORKS when an add-in has a PropertyManager page displayed and a selection is made that passes the selection filter criteria set up for a selection list box. The add-in can then:
- Take the Dispatch pointer and the selection type.
- QueryInterface the Dispatch pointer to get the specific interface.
- Use methods or properties of that interface to determine if the selection should be allowed or not. If the selection is:
- - accepted, return true, and processing continues normally.
    - or -
  - rejected, return false, and SOLIDWORKS does not accept the selection, just as if the selection did not pass the selection filter criteria of the selection list box.

The add-in should not release the Dispatch pointer. SOLIDWORKS will release the Dispatch pointer upon return from this method.

The method is called during the process of SOLIDWORKS selection. It is neither a pre-notification nor post-notification. The add-in should not be taking any action that might affect the model or the selection list. The add-in should only be querying information and then returning true/VARIANT_TRUE or false/VARIANT_FALSE.

ItemText is returned to SOLIDWORKS and stored on the selected object and can be used by your PropertyManager page selection list boxes for the life of that selection.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
