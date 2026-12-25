---
type: method
interface: ISwAddinBroker
member: GetSelectedObjectsBBox
returns: void
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents, selections]
---

# ISwAddinBroker.GetSelectedObjectsBBox

Gets the selected entities bounding box from an add-in.

## Signature

```csharp
void GetSelectedObjectsBBox(System.Object pDoc, System.Int32 Option, out System.Object BoxCorners)
```

## Parameters

- `pDoc` (System.Object): SOLIDWORKS document
- `Option` (System.Int32): Option as defined in swAddinBrokerBBoxOption_e
- `BoxCorners` (System.Object): Array of six doubles of the points of the bounding box

## Remarks

The order of the points follows the same convention as all SOLIDWORKS bounding boxes.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
