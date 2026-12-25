---
type: method
interface: ICustomPropertyManager
member: IGetNames
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# ICustomPropertyManager.IGetNames

Gets the names of the custom properties.

## Signature

```csharp
System.String IGetNames(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of custom properties

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings of the names of the custom properties

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ICustomPropertyManager::Count before calling this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ICustomPropertyManager.GetNames`
