---
type: method
interface: IBody2
member: ISave
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, file-io, geometry]
---

# IBody2.ISave

Saves this body.

## Signature

```csharp
void ISave(System.Object StreamIn)
```

## Parameters

- `StreamIn` (System.Object): Stream to use for the save

## Remarks

If you want to save the solid body associated with the document, then save the document.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.Save`
- `IModeler.IRestore2`
- `IModeler.Restore`
