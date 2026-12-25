---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSelectionboxCalloutCreated
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnSelectionboxCalloutCreated

Performs some processing while the callout for this selection box is created.

## Signature

```csharp
void OnSelectionboxCalloutCreated(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of this selection box

## Remarks

This method is only called if callouts have been enabled for the selection box as indicated by the Id argument. Use IPropertyManagerPageSelectionbox::SetCalloutLabel to enable callouts.

You can collect information using this method. For example, you can get the selection type from the last selection. Next, use the IPropertyManagerPageSelectionbox::Callout property to get the ICallout object. Then, use the various ICallout properties to control the callout text and display characteristics based on that selection information.

This method is a pre-notification.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)

## See Also

- `IPropertyManagerPage2Handler9.OnSelectionboxCalloutDestroyed`
