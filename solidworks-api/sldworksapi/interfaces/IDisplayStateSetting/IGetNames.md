---
type: method
interface: IDisplayStateSetting
member: IGetNames
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IDisplayStateSetting.IGetNames

Gets the display state names for this display state setting.

## Signature

```csharp
System.String IGetNames(System.Int32 DsNameCount)
```

## Parameters

- `DsNameCount` (System.Int32): Number of display state names

## Return Value

- in-process, unmanaged C++: Pointer to an array display state names
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IDisplayStateSetting::GetNameCount to populate DsNameCount.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IDisplayStateSetting.Names`
- `IDisplayStateSetting.ISetNames`
