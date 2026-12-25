---
type: method
interface: IPropertyManagerPage2Handler5
member: OnSelectionboxCalloutDestroyed
returns: void
docset: swpublished
deprecated: true
since_version: 2008 SP0
categories: [selections]
---

# IPropertyManagerPage2Handler5.OnSelectionboxCalloutDestroyed

Obsoleted. Superseded by IPropertyManagerPage2Handler6::OnSelectionboxCalloutDestroyed.

## Signature

```csharp
void OnSelectionboxCalloutDestroyed(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of this selection box

## Remarks

This method is:
- only called if callouts have been enabled for the selection box as indicated by the Id argument. Use IPropertyManagerPageSelectionbox::SetCalloutLabel to enable callouts.
- a post-notification. The callout pointed to by IPropertyManagerPageSelectionbox::Callout no longer exists, so do not make any calls to ICallout methods.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
