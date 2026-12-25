---
type: method
interface: IConfiguration
member: GetCustomProperties
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IConfiguration.GetCustomProperties

Obsolete. Superseded by IConfiguration::CustomPropertyManager.

## Signature

```csharp
System.Int32 GetCustomProperties(ref System.Object PropNames, ref System.Object PropValues, ref System.Object PropTypes)
```

The help page gives `PropNames`, `PropTypes` and `PropValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PropNames` (System.Object)
- `PropValues` (System.Object)
- `PropTypes` (System.Object)
