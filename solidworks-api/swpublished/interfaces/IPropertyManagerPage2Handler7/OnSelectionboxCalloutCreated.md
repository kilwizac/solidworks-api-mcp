---
type: method
interface: IPropertyManagerPage2Handler7
member: OnSelectionboxCalloutCreated
returns: void
docset: swpublished
deprecated: true
since_version: 2010 SP0
categories: [selections]
---

# IPropertyManagerPage2Handler7.OnSelectionboxCalloutCreated

Obsoleted. Superseded by IPropertyManagerPage2Handler8::OnSelectionboxCalloutCreated.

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

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IPropertyManagerPage2Handler7.OnSelectionboxCalloutDestroyed`
