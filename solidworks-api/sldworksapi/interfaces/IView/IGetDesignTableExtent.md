---
type: method
interface: IView
member: IGetDesignTableExtent
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings, ui]
---

# IView.IGetDesignTableExtent

Gets the size and location of the design table associated with this drawing view.

## Signature

```csharp
System.Double IGetDesignTableExtent()
```

## Return Value

Array of 6 doubles; the lower left (x,y,z) and upper right (x,y,z) values indicating the design table extents; values are in meters and refer to drawing view space

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IView.HasDesignTable`
- `IView.GetDesignTableExtent`
