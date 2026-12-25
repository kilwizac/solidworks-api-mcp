---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSelectionboxCalloutDestroyed
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnSelectionboxCalloutDestroyed

Performs some processing after the callout for this selection box is destroyed.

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

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)

## See Also

- `IPropertyManagerPage2Handler9.OnSelectionboxCalloutCreated`
