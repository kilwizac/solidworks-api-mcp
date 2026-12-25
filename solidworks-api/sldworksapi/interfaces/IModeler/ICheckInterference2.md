---
type: method
interface: IModeler
member: ICheckInterference2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.ICheckInterference2

Obsolete. Superseded by IModeler::ICheckInterference3.

## Signature

```csharp
void ICheckInterference2(out Face2 Body1InterferedFaceArray, out Face2 Body2InterferedFaceArray, out Body2 IntersectedBodyArray)
```

## Parameters

- `Body1InterferedFaceArray` (Face2): Array of faces that interfered from the first body with the second body
- `Body2InterferedFaceArray` (Face2): Array of faces that interfered from the second body with the first body
- `IntersectedBodyArray` (Body2): Bodies generated from the intersection of the input bodies

## Remarks

Before calling this method, call IModeler::ICheckInterferenceCount2 to allocate memory for the arrays returned from this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.CheckInterference`
- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
