---
type: method
interface: IModeler
member: ISplitFaceOnParam2
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IModeler.ISplitFaceOnParam2

Splits and retrieves the faces on the U or V parameter.

## Signature

```csharp
Face2 ISplitFaceOnParam2()
```

## Return Value

Array of new faces

## Remarks

The split is defined by calling IModeler::ISplitFaceOnParamCount2. Then call this method to retrieve the list of new faces allocated.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.SplitFaceOnParam`
