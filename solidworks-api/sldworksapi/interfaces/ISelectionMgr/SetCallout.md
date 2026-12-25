---
type: method
interface: ISelectionMgr
member: SetCallout
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.SetCallout

Adds a callout to the currently selected object.

## Signature

```csharp
System.Boolean SetCallout(System.Int32 Index, Callout PCallout)
```

## Parameters

- `Index` (System.Int32): Index number of the selected object
- `PCallout` (Callout): Callout (see Remarks)

## Return Value

True if the callout is added to the selected object, false if not

## Remarks

Use ISelectionMgr::CreateCallout2 to set the properties of the callout. Then use ISelectionMgr::SetCallout to add the callout to an already selected object.

## Availability

SOLIDWORKS 2006 FCS, Revision number 14.0
