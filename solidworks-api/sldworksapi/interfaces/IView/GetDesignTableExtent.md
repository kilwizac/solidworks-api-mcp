---
type: method
interface: IView
member: GetDesignTableExtent
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings, ui]
---

# IView.GetDesignTableExtent

Gets the size and location of the design table associated with this drawing view.

## Signature

```csharp
System.Object GetDesignTableExtent()
```

## Return Value

Array of 6 doubles; the lower left (x,y,z) and upper right (x,y,z) values indicating the design table extents; values are in meters and refer to drawing view space

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IView.HasDesignTable`
- `IView.IGetDesignTableExtent`
