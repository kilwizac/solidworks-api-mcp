---
type: method
interface: IModeler
member: IRestore2
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.IRestore2

Restores a temporary body object from the specified stream.

## Signature

```csharp
Body2 IRestore2(System.Object StreamIn)
```

## Parameters

- `StreamIn` (System.Object): IStream interface for storage inside the SOLIDWORKS document

## Return Value

Temporary body

## Remarks

You can use a temporary body object for display purposes. You can generate temporary bodies using such methods as IModeler::CreateBodyFromFaces2 or IModeler::ICreateBodyFromFaces3. Temporary bodies are not saved with the document unless you explicitly save them using IBody2::Save or IBody2::ISave.

You can obtain the StreamIn object by calling IModelDoc2::IGet3rdPartyStorage and by specifying the stream name that was used during the body save operation.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.Restore`
